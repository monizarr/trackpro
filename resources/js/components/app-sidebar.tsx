import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { SharedData, type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { BookOpen, Folder, Layers, LayoutGrid, Package, Users } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/owner/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Stok Bahan Baku',
        href: '/owner/stocks',
        icon: Layers,
    },
    {
        title: 'Produk',
        href: '/owner/products',
        icon: Package,
    },
    {
        title: 'Staff',
        href: '/owner/employees',
        icon: Users,
    },
    {
        title: 'Gaji',
        href: '/owner/salaries',
        icon: Users,
    },
];

const kaGudangNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/kagud/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Stok Bahan Baku',
        href: '/kagud/raw-material',
        icon: Layers,
    },
    {
        title: 'Produk Jadi',
        href: '/kagud/finished-products',
        icon: Package,
    },
    {
        title: 'Produk BS',
        href: '/kagud/failed-products',
        icon: Package,
    },
];

const kaProduksiNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/kapro/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Kelola Produksi',
        href: '/kapro/production',
        icon: Layers,
    },
];

const pemotongNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/pemotong/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Potongan',
        href: '/pemotong/cutting',
        icon: Layers,
    },
];

const penjahitNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/penjahit/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Jahitan',
        href: '/penjahit/sewing',
        icon: Layers,
    },
];

const finishingNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/finishing/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Finishing',
        href: '/finishing/finishing',
        icon: Layers,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: Folder,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    const { auth } = usePage<SharedData>().props;
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                {auth.user.role_id === 1 && <NavMain items={mainNavItems} />}
                {auth.user.role_id === 2 && <NavMain items={kaGudangNavItems} />}
                {auth.user.role_id === 3 && <NavMain items={kaProduksiNavItems} />}
                {auth.user.role_id === 4 && <NavMain items={pemotongNavItems} />}
                {auth.user.role_id === 5 && <NavMain items={penjahitNavItems} />}
                {auth.user.role_id === 6 && <NavMain items={finishingNavItems} />}
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
