import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { getTranslation } from '@/lib/i18n'
import { useLocale } from '@/components/providers/locale-provider-server' // Assuming a server-side locale hook
import type { Order } from '@/lib/types'

export default async function OrdersPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { locale } = useLocale(); // Get locale on the server

  const t = (key: string) => getTranslation(locale, key);

  if (!user) {
    return null; // Should be redirected by middleware/layout
  }

  const { data: orders, error } = await supabase
    .from('orders')
    .select(`
      id,
      tiktok_link,
      quantity,
      total_amount,
      status,
      created_at,
      services (
        name,
        name_ar,
        category
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching orders:', error);
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <h1 className="text-2xl font-bold text-red-500">{t('error')}</h1>
        <p className="text-muted-foreground">{t('orders.fetch_error')}</p>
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
        <CardTitle>{t('orders.my_orders')}</CardTitle>
        <CardDescription>{t('orders.manage_orders_description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {orders && orders.length > 0 ? (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('orders.order_id')}</TableHead>
                  <TableHead>{t('orders.service')}</TableHead>
                  <TableHead>{t('orders.tiktok_link')}</TableHead>
                  <TableHead>{t('orders.quantity')}</TableHead>
                  <TableHead>{t('orders.total_amount')}</TableHead>
                  <TableHead>{t('orders.status')}</TableHead>
                  <TableHead>{t('orders.order_date')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order: Order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id.substring(0, 8)}...</TableCell>
                    <TableCell>{locale === 'ar' ? order.services?.name_ar : order.services?.name}</TableCell>
                    <TableCell>
                      <a href={order.tiktok_link} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                        {order.tiktok_link.substring(0, 30)}...
                      </a>
                    </TableCell>
                    <TableCell>{order.quantity.toLocaleString()}</TableCell>
                    <TableCell>${order.total_amount.toFixed(2)}</TableCell>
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
          <p className="text-muted-foreground">{t('orders.no_orders_found')}</p>
        )}
      </CardContent>
    </Card>
  );
}
