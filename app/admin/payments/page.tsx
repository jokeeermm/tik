'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { createClient } from '@/lib/supabase/server'
import { useLocale } from '@/components/providers/locale-provider'
import { getTranslation } from '@/lib/i18n'
import type { Payment } from '@/lib/types'
import { format } from 'date-fns'
import { Search, ExternalLink, CheckCircle, XCircle, Clock, Eye } from 'lucide-react'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default async function AdminPaymentsPage() {
  const supabaseClient = createClient()
  const { supabase } = useSupabase()
  const { locale } = useLocale();
  const t = (key: string) => getTranslation(locale, key);

  const [orders, setOrders] = useState<any[]>([])
  const [filteredOrders, setFilteredOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('pending')
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null)

  const { data: payments, error } = await supabaseClient
    .from('payments')
    .select(`
      id,
      amount,
      currency,
      status,
      transaction_id,
      payment_gateway,
      created_at,
      users (
        email,
        full_name
      ),
      orders (
        id,
        tiktok_link,
        quantity,
        services (
          name,
          name_ar
        )
      )
    `)
    .order('created_at', { ascending: false });

  useEffect(() => {
    const fetchOrders = async () => {
      const { data, error } = await supabase
        .from('orders')
        .select(`
          *,
          service:services(name, name_ar, category),
          profile:profiles(full_name, email)
        `)
        .not('payment_proof_url', 'is', null)
        .order('created_at', { ascending: false })

      if (data && !error) {
        setOrders(data)
        setFilteredOrders(data.filter(order => order.status === 'pending'))
      }
      setLoading(false)
    }

    fetchOrders()
  }, [supabase])

  useEffect(() => {
    let filtered = orders

    if (searchTerm) {
      filtered = filtered.filter(order => 
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.profile?.email?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter)
    }

    setFilteredOrders(filtered)
  }, [orders, searchTerm, statusFilter])

  const updatePaymentStatus = async (orderId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ 
          status: newStatus,
          updated_at: new Date().toISOString()
        })
        .eq('id', orderId)

      if (error) {
        toast.error('Failed to update payment status')
      } else {
        toast.success('Payment status updated successfully')
        // Refresh orders
        const { data } = await supabase
          .from('orders')
          .select(`
            *,
            service:services(name, name_ar, category),
            profile:profiles(full_name, email)
          `)
          .not('payment_proof_url', 'is', null)
          .order('created_at', { ascending: false })
        
        if (data) {
          setOrders(data)
        }
      }
    } catch (error) {
      toast.error('An error occurred')
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
      case 'processing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
      default:
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
    }
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'failed':
        return 'destructive';
      case 'refunded':
        return 'outline';
      default:
        return 'outline';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <div className="h-8 bg-muted rounded w-48 mb-2" />
            <div className="h-4 bg-muted rounded w-64" />
          </div>
        </div>
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="flex justify-between">
                  <div className="space-y-2">
                    <div className="h-5 bg-muted rounded w-32" />
                    <div className="h-4 bg-muted rounded w-48" />
                  </div>
                  <div className="h-6 bg-muted rounded w-20" />
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {locale === 'en' ? 'Payment Verification' : 'التحقق من المدفوعات'}
        </h1>
        <p className="text-muted-foreground">
          {locale === 'en' 
            ? 'Review and verify customer payment proofs'
            : 'مراجعة والتحقق من إثباتات دفع العملاء'
          }
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={locale === 'en' ? 'Search payments...' : 'البحث في المدفوعات...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder={locale === 'en' ? 'Filter by status' : 'تصفية حسب الحالة'} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{locale === 'en' ? 'All Status' : 'جميع الحالات'}</SelectItem>
            <SelectItem value="pending">{t('orders.pending')}</SelectItem>
            <SelectItem value="processing">{t('orders.processing')}</SelectItem>
            <SelectItem value="completed">{t('orders.completed')}</SelectItem>
            <SelectItem value="cancelled">{t('orders.cancelled')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold text-yellow-600">
                  {orders.filter(o => o.status === 'pending').length}
                </p>
                <p className="text-sm text-yellow-600">
                  {locale === 'en' ? 'Pending Review' : 'في انتظار المراجعة'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Eye className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-blue-600">
                  {orders.filter(o => o.status === 'processing').length}
                </p>
                <p className="text-sm text-blue-600">
                  {locale === 'en' ? 'Processing' : 'قيد المعالجة'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-green-600">
                  {orders.filter(o => o.status === 'completed').length}
                </p>
                <p className="text-sm text-green-600">
                  {locale === 'en' ? 'Completed' : 'مكتمل'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <XCircle className="h-8 w-8 text-red-600" />
              <div>
                <p className="text-2xl font-bold text-red-600">
                  {orders.filter(o => o.status === 'cancelled').length}
                </p>
                <p className="text-sm text-red-600">
                  {locale === 'en' ? 'Rejected' : 'مرفوض'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <Card key={order.id} className={order.status === 'pending' ? 'border-yellow-200 bg-yellow-50/50 dark:bg-yellow-950/10' : ''}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <CardTitle className="text-lg">
                    {locale === 'ar' ? order.service?.name_ar : order.service?.name}
                  </CardTitle>
                  <CardDescription>
                    <div className="space-y-1">
                      <p>{locale === 'en' ? 'Order ID:' : 'رقم الطلب:'} {order.id.slice(0, 8)}...</p>
                      <p>{locale === 'en' ? 'Customer:' : 'العميل:'} {order.profile?.email}</p>
                      <p>{locale === 'en' ? 'Amount:' : 'المبلغ:'} ${order.total_amount.toFixed(2)}</p>
                    </div>
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(order.status)}>
                    {t(`orders.${order.status}`)}
                  </Badge>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" onClick={() => setSelectedOrder(order)}>
                        <Eye className="h-4 w-4 mr-1" />
                        {locale === 'en' ? 'Review' : 'مراجعة'}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>
                          {locale === 'en' ? 'Payment Verification' : 'التحقق من الدفع'}
                        </DialogTitle>
                        <DialogDescription>
                          {locale === 'en' ? 'Review payment proof and update order status' : 'مراجعة إثبات الدفع وتحديث حالة الطلب'}
                        </DialogDescription>
                      </DialogHeader>
                      {selectedOrder && (
                        <div className="space-y-6">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">{t('orders.service')}</p>
                              <p className="text-sm">
                                {locale === 'ar' ? selectedOrder.service?.name_ar : selectedOrder.service?.name}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">{locale === 'en' ? 'Customer' : 'العميل'}</p>
                              <p className="text-sm">{selectedOrder.profile?.email}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">{t('orders.quantity')}</p>
                              <p className="text-sm">{selectedOrder.quantity.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">{t('orders.amount')}</p>
                              <p className="text-sm font-bold text-green-600">${selectedOrder.total_amount.toFixed(2)}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">{t('form.payment_method')}</p>
                              <p className="text-sm capitalize">{selectedOrder.payment_method.replace('_', ' ')}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">{locale === 'en' ? 'Order Date' : 'تاريخ الطلب'}</p>
                              <p className="text-sm">{format(new Date(selectedOrder.created_at), 'MMM dd, yyyy HH:mm')}</p>
                            </div>
                          </div>

                          <div>
                            <p className="text-sm font-medium text-muted-foreground mb-2">TikTok Link</p>
                            <div className="flex items-center gap-2">
                              <p className="text-sm text-blue-600 truncate flex-1">{selectedOrder.tiktok_link}</p>
                              <Button variant="outline" size="sm" asChild>
                                <a href={selectedOrder.tiktok_link} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="h-4 w-4" />
                                </a>
                              </Button>
                            </div>
                          </div>

                          {selectedOrder.payment_proof_url && (
                            <div>
                              <p className="text-sm font-medium text-muted-foreground mb-2">
                                {locale === 'en' ? 'Payment Proof' : 'إثبات الدفع'}
                              </p>
                              <div className="border rounded-lg p-4 bg-muted/50">
                                <div className="flex items-center justify-between">
                                  <p className="text-sm text-muted-foreground">
                                    {locale === 'en' ? 'Click to view payment proof' : 'انقر لعرض إثبات الدفع'}
                                  </p>
                                  <Button variant="outline" size="sm" asChild>
                                    <a href={selectedOrder.payment_proof_url} target="_blank" rel="noopener noreferrer">
                                      <ExternalLink className="h-4 w-4 mr-1" />
                                      {locale === 'en' ? 'View Proof' : 'عرض الإثبات'}
                                    </a>
                                  </Button>
                                </div>
                              </div>
                            </div>
                          )}

                          {selectedOrder.notes && (
                            <div>
                              <p className="text-sm font-medium text-muted-foreground mb-2">
                                {locale === 'en' ? 'Customer Notes' : 'ملاحظات العميل'}
                              </p>
                              <p className="text-sm p-3 bg-muted/50 rounded-lg">{selectedOrder.notes}</p>
                            </div>
                          )}

                          <div className="flex justify-end space-x-2 pt-4 border-t">
                            <Button 
                              variant="outline" 
                              onClick={() => updatePaymentStatus(selectedOrder.id, 'cancelled')}
                              className="text-red-600 hover:text-red-700"
                            >
                              <XCircle className="h-4 w-4 mr-1" />
                              {locale === 'en' ? 'Reject' : 'رفض'}
                            </Button>
                            <Button 
                              variant="outline" 
                              onClick={() => updatePaymentStatus(selectedOrder.id, 'processing')}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              {locale === 'en' ? 'Process' : 'معالجة'}
                            </Button>
                            <Button 
                              onClick={() => updatePaymentStatus(selectedOrder.id, 'completed')}
                              className="text-green-600 hover:text-green-700"
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              {locale === 'en' ? 'Approve' : 'موافقة'}
                            </Button>
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">{t('form.payment_method')}</p>
                  <p className="font-medium capitalize">{order.payment_method.replace('_', ' ')}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t('orders.quantity')}</p>
                  <p className="font-medium">{order.quantity.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{locale === 'en' ? 'Submitted' : 'تم الإرسال'}</p>
                  <p className="font-medium">{format(new Date(order.created_at), 'MMM dd, HH:mm')}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{locale === 'en' ? 'Priority' : 'الأولوية'}</p>
                  <Badge variant={order.status === 'pending' ? 'destructive' : 'secondary'}>
                    {order.status === 'pending' 
                      ? (locale === 'en' ? 'High' : 'عالية')
                      : (locale === 'en' ? 'Normal' : 'عادية')
                    }
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <CheckCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              {locale === 'en' ? 'No payments to review' : 'لا توجد مدفوعات للمراجعة'}
            </h3>
            <p className="text-muted-foreground">
              {locale === 'en' 
                ? 'All payments have been processed or no payments match your filters.'
                : 'تم معالجة جميع المدفوعات أو لا توجد مدفوعات تطابق المرشحات.'
              }
            </p>
          </CardContent>
        </Card>
      )}

      {payments && payments.length > 0 ? (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('admin.payments.payment_id')}</TableHead>
                <TableHead>{t('admin.payments.user_email')}</TableHead>
                <TableHead>{t('admin.payments.order_id')}</TableHead>
                <TableHead>{t('admin.payments.service')}</TableHead>
                <TableHead>{t('admin.payments.amount')}</TableHead>
                <TableHead>{t('admin.payments.gateway')}</TableHead>
                <TableHead>{t('admin.payments.transaction_id')}</TableHead>
                <TableHead>{t('admin.payments.status')}</TableHead>
                <TableHead>{t('admin.payments.payment_date')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment: Payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-medium">{payment.id.substring(0, 8)}...</TableCell>
                  <TableCell>{payment.users?.email}</TableCell>
                  <TableCell>{payment.orders?.id.substring(0, 8)}...</TableCell>
                  <TableCell>{locale === 'ar' ? payment.orders?.services?.name_ar : payment.orders?.services?.name}</TableCell>
                  <TableCell>{payment.amount.toFixed(2)} {payment.currency}</TableCell>
                  <TableCell>{payment.payment_gateway || '-'}</TableCell>
                  <TableCell>{payment.transaction_id || '-'}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(payment.status)}>
                      {payment.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(payment.created_at).toLocaleDateString(locale === 'ar' ? 'ar-EG' : 'en-US')}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <p className="text-muted-foreground">{t('admin.payments.no_payments_found')}</p>
      )}
    </div>
  );
}
