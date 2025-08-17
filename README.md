# TikTool Web App

This is a modern, mobile-app-like web application for TikTok growth services, built with Next.js, Supabase, Tailwind CSS, and Shadcn/ui.

## Features

-   **Modern & Unique Design**: Clean, mobile-app-like aesthetic with attractive color gradients, subtle animations (Framer Motion), glass effects, and interactive icons.
-   **Multi-language Support**: Full Arabic and English localization.
-   **User Authentication**: Secure login, signup, and password reset powered by Supabase Auth.
-   **Dashboard**: Personalized user dashboard to track orders and manage profiles.
-   **Admin Panel**: Comprehensive admin interface for managing users, services, orders, and payments.
-   **Service Management**: Admins can add, edit, and delete TikTok growth services.
-   **Order Placement**: Users can easily place orders for various TikTok services.
-   **Error Handling**: Robust error pages for 404, general errors, and loading states.
-   **Theming**: Light and dark mode support.
-   **Toast Notifications**: Interactive toast messages for user feedback.
-   **AI Assistant Widget**: (Future integration) A floating chat widget for AI-powered support.

## Technologies Used

-   **Next.js**: React framework for building full-stack web applications.
-   **React Server Components (RSC)**: For improved performance and SEO.
-   **Supabase**: Open-source Firebase alternative for database (PostgreSQL), authentication, and storage.
-   **Tailwind CSS**: Utility-first CSS framework for rapid UI development.
-   **Shadcn/ui**: Re-usable UI components built with Radix UI and Tailwind CSS.
-   **Lucide React**: Beautifully crafted open-source icons.
-   **Framer Motion**: For declarative animations.
-   **Vercel**: For deployment.

## Getting Started

Follow these steps to set up and run the project locally.

### 1. Clone the repository

\`\`\`bash
git clone https://github.com/your-username/tiktool-webapp.git
cd tiktool-webapp
\`\`\`

### 2. Install dependencies

\`\`\`bash
npm install
# or
yarn install
\`\`\`

### 3. Set up Supabase

If you don't have a Supabase project, create one at [Supabase.com](https://supabase.com/).

-   **Get your Supabase credentials**:
    -   `NEXT_PUBLIC_SUPABASE_URL` (Project URL)
    -   `NEXT_PUBLIC_SUPABASE_ANON_KEY` (anon public key)
    -   `SUPABASE_SERVICE_ROLE_KEY` (service_role key - **keep this secret!**)
    -   `SUPABASE_JWT_SECRET` (JWT Secret - from Authentication -> JWT Settings)

-   **Create a `.env.local` file** in the root of your project and add your Supabase credentials:

    \`\`\`env
    NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
    NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
    SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
    SUPABASE_JWT_SECRET=YOUR_SUPABASE_JWT_SECRET

    # Optional: For email notifications (e.g., Resend)
    # RESEND_API_KEY=YOUR_RESEND_API_KEY

    # Optional: For payment gateway (e.g., Stripe)
    # NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=YOUR_STRIPE_PUBLISHABLE_KEY
    # STRIPE_SECRET_KEY=YOUR_STRIPE_SECRET_KEY
    # STRIPE_WEBHOOK_SECRET=YOUR_STRIPE_WEBHOOK_SECRET

    # Your site URL for redirects (e.g., for password reset, payment success/cancel)
    NEXT_PUBLIC_SITE_URL=http://localhost:3000
    \`\`\`

-   **Run SQL migrations and seed data**:
    -   Go to your Supabase project dashboard.
    -   Navigate to `SQL Editor`.
    -   Run the SQL scripts located in the `scripts/` directory in order:
        1.  `01-create-tables.sql`
        2.  `02-seed-data.sql`
        3.  `03-create-storage-bucket.sql` (if you plan to use payment proof uploads)

### 4. Run the development server

\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

1.  **Push your code to a Git repository** (GitHub, GitLab, Bitbucket).
2.  **Connect your repository to Vercel**.
3.  **Add your environment variables** in the Vercel project settings.
4.  **Deploy!**

## Contributing

Feel free to contribute to this project by opening issues or submitting pull requests.
\`\`\`
