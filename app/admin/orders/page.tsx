import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { getTranslation } from '@/lib/i18n'
import { useLocale } from '@/components/providers/locale-provider-server'
import type { Order } from '@/lib/types'

export default async function AdminOrdersPage() {
  const supabase = createClient()
  const { locale } = useLocale();
  const t = (key: string) => getTranslation(locale, key);

  const { data: orders, error } = await supabase
    .from('orders')
    .select(`
      id,
      tiktok_link,
      quantity,
      total_amount,
      payment_method,
      payment_proof_url,
      status,
      created_at,
      users (
        email,
        full_name
      ),
      services (
        name,
        name_ar,
        category
      )
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching admin orders:', error);
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <h1 className="text-2xl font-bold text-red-500">{t('error')}</h1>
        <p className="text-muted-foreground">{t('admin.orders.fetch_error')}</p>
      </div>
    );
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'processing':
        return 'secondary';
      case 'pending':
      case 'pending_payment':
        return 'warning';
      case 'cancelled':
      case 'refunded':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('admin.orders.all_orders')}</CardTitle>
        <CardDescription>{t('admin.orders.manage_all_orders')}</CardDescription>
      </CardHeader>
      <CardContent>
        {orders && orders.length > 0 ? (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('admin.orders.order_id')}</TableHead>
                  <TableHead>{t('admin.orders.user_email')}</TableHead>
                  <TableHead>{t('admin.orders.service')}</TableHead>
                  <TableHead>{t('admin.orders.tiktok_link')}</TableHead>
                  <TableHead>{t('admin.orders.quantity')}</TableHead>
                  <TableHead>{t('admin.orders.total_amount')}</TableHead>
                  <TableHead>{t('admin.orders.payment_method')}</TableHead>
                  <TableHead>{t('admin.orders.payment_proof')}</TableHead>
                  <TableHead>{t('admin.orders.status')}</TableHead>
                  <TableHead>{t('admin.orders.order_date')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order: Order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id.substring(0, 8)}...</TableCell>
                    <TableCell>{order.users?.email}</TableCell>
                    <TableCell>{locale === 'ar' ? order.services?.name_ar : order.services?.name}</TableCell>
                    <TableCell>
                      <a href={order.tiktok_link} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                        {order.tiktok_link.substring(0, 20)}...
                      </a>
                    </TableCell>
                    <TableCell>{order.quantity.toLocaleString()}</TableCell>
                    <TableCell>${order.total_amount.toFixed(2)}</TableCell>
                    <TableCell>{order.payment_method}</TableCell>
                    <TableCell>
                      {order.payment_proof_url ? (
                        <a href={order.payment_proof_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                          {t('admin.orders.view_proof')}
                        </a>
                      ) : (
                        <span className="text-muted-foreground">{t('admin.orders.no_proof')}</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(order.status)}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{new Date(order.created_at).toLocaleDateString(locale === 'ar' ? 'ar-EG' : 'en-US')}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <p className="text-muted-foreground">{t('admin.orders.no_orders_found')}</p>
        )}
      </CardContent>
    </Card>
  );
}
