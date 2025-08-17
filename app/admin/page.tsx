import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Package, DollarSign, Users, CheckCircle } from 'lucide-react'
import { getTranslation } from '@/lib/i18n'
import { useLocale } from '@/components/providers/locale-provider-server' // Assuming a server-side locale hook

export default async function AdminDashboardPage() {
  const supabase = createClient()
  const { locale } = useLocale(); // Get locale on the server

  const t = (key: string) => getTranslation(locale, key);

  // Fetch total users
  const { count: totalUsers, error: usersError } = await supabase
    .from('users')
    .select('*', { count: 'exact', head: true });

  // Fetch total orders
  const { count: totalOrders, error: ordersError } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true });

  // Fetch total completed orders
  const { count: completedOrders, error: completedOrdersError } = await supabase
    .from('orders')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'completed');

  // Fetch total revenue (sum of total_amount from completed orders)
  const { data: revenueData, error: revenueError } = await supabase
    .from('orders')
    .select('total_amount')
    .eq('status', 'completed');

  const totalRevenue = revenueData?.reduce((sum, order) => sum + order.total_amount, 0) || 0;

  if (usersError || ordersError || completedOrdersError || revenueError) {
    console.error('Error fetching admin dashboard data:', usersError || ordersError || completedOrdersError || revenueError);
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <h1 className="text-2xl font-bold text-red-500">{t('error')}</h1>
        <p className="text-muted-foreground">{t('admin.data_fetch_error')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{t('admin.welcome_admin')}</h1>
      <p className="text-muted-foreground">{t('admin.overview_message')}</p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('admin.total_users')}</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers}</div>
            <p className="text-xs text-muted-foreground">{t('admin.registered_users')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('admin.total_orders')}</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-muted-foreground">{t('admin.all_orders_placed')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('admin.completed_orders')}</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedOrders}</div>
            <p className="text-xs text-muted-foreground">{t('admin.orders_successfully_completed')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('admin.total_revenue')}</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">{t('admin.total_earnings')}</p>
          </CardContent>
        </Card>
      </div>

      {/* You can add more admin-specific components here, e.g., recent orders, user activity */}
      <Card>
        <CardHeader>
          <CardTitle>{t('admin.quick_actions')}</CardTitle>
          <CardDescription>{t('admin.perform_common_tasks')}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <a href="/admin/orders" className="flex items-center gap-2 p-4 border rounded-md hover:bg-muted transition-colors">
            <Package className="h-5 w-5" />
            <span>{t('admin.manage_orders')}</span>
          </a>
          <a href="/admin/users" className="flex items-center gap-2 p-4 border rounded-md hover:bg-muted transition-colors">
            <Users className="h-5 w-5" />
            <span>{t('admin.manage_users')}</span>
          </a>
          <a href="/admin/services" className="flex items-center gap-2 p-4 border rounded-md hover:bg-muted transition-colors">
            <Package className="h-5 w-5" />
            <span>{t('admin.manage_services')}</span>
          </a>
          <a href="/admin/payments" className="flex items-center gap-2 p-4 border rounded-md hover:bg-muted transition-colors">
            <DollarSign className="h-5 w-5" />
            <span>{t('admin.view_payments')}</span>
          </a>
        </CardContent>
      </Card>
    </div>
  )
}
