import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Package, DollarSign, Users, CheckCircle } from 'lucide-react'
import { getTranslation } from '@/lib/i18n'
import { useLocale } from '@/components/providers/locale-provider-server' // Assuming a server-side locale hook

export default async function DashboardPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { locale } = useLocale(); // Get locale on the server

  const t = (key: string) => getTranslation(locale, key);

  if (!user) {
    // This case should ideally be handled by middleware or layout redirect
    return null;
  }

  // Fetch user's orders
  const { data: orders, error: ordersError } = await supabase
    .from('orders')
    .select('id, status, total_amount')
    .eq('user_id', user.id);

  // Fetch user's profile
  const { data: profile, error: profileError } = await supabase
    .from('users')
    .select('full_name')
    .eq('id', user.id)
    .single();

  if (ordersError || profileError) {
    console.error('Error fetching dashboard data:', ordersError || profileError);
    // Handle error gracefully, maybe show an error message
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <h1 className="text-2xl font-bold text-red-500">{t('error')}</h1>
        <p className="text-muted-foreground">{t('dashboard.data_fetch_error')}</p>
      </div>
    );
  }

  const totalOrders = orders?.length || 0;
  const completedOrders = orders?.filter(order => order.status === 'completed').length || 0;
  const totalSpent = orders?.reduce((sum, order) => sum + order.total_amount, 0) || 0;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{t('dashboard.welcome_message', { name: profile?.full_name || user.email })}</h1>
      <p className="text-muted-foreground">{t('dashboard.overview_message')}</p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('dashboard.total_orders')}</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-muted-foreground">{t('dashboard.orders_placed')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('dashboard.completed_orders')}</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedOrders}</div>
            <p className="text-xs text-muted-foreground">{t('dashboard.orders_completed')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('dashboard.total_spent')}</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalSpent.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">{t('dashboard.money_spent')}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('dashboard.recent_activity')}</CardTitle>
          <CardDescription>{t('dashboard.latest_orders')}</CardDescription>
        </CardHeader>
        <CardContent>
          {orders && orders.length > 0 ? (
            <ul className="space-y-2">
              {orders.slice(0, 5).map((order) => ( // Show up to 5 recent orders
                <li key={order.id} className="flex items-center justify-between p-2 border rounded-md">
                  <span className="font-medium">{t('dashboard.order_id', { id: order.id.substring(0, 8) })}</span>
                  <span className={`text-sm font-semibold ${
                    order.status === 'completed' ? 'text-green-600' :
                    order.status === 'pending' ? 'text-yellow-600' :
                    'text-red-600'
                  }`}>
                    {order.status}
                  </span>
                  <span className="text-muted-foreground">${order.total_amount.toFixed(2)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">{t('dashboard.no_orders')}</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
