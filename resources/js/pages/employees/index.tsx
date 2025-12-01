import ChevronDown from '@/components/icons/chevron-down';
import ChevronUp from '@/components/icons/chevron-up';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout'
import { tipePekerja } from '@/lib/utils';
import { BreadcrumbItem } from '@/types';
import { Pekerja } from '@/types/entity';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Pekerja',
        href: '/employees',
    },
];
import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    SortingState,
    useReactTable,
} from "@tanstack/react-table";
import axios from 'axios';
import { ChevronsUpDown } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

const columns: ColumnDef<Pekerja>[] = [
    {
        accessorKey: "nama",
        header: ({ column }) => (
            <button
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                className="font-semibold flex items-center gap-1 cursor-pointer"
            >
                SKU
                {column.getIsSorted() === "asc" ? <ChevronUp /> : column.getIsSorted() === "desc" ? <ChevronDown /> : <ChevronsUpDown />}
            </button>
        ),
        cell: ({ row }) => (
            <div
                className="text-left cursor-pointer hover:bg-gray-100 dark:hover:bg-zinc-800 p-1 rounded"
                onClick={() => {
                    navigator.clipboard.writeText(row.original.nama)
                        .then(() => {
                            // Optional: Add visual feedback
                            const el = document.activeElement as HTMLElement;
                            if (el) el.blur();
                        })
                        .catch(err => console.error('Failed to copy text: ', err));
                }}
                title="Klik untuk menyalin Nama"
            >
                {row.original.nama}
            </div>
        ),
    },
    {
        accessorKey: "jabatan",
        header: ({ column }) => (
            <button
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                className="font-semibold flex items-center gap-1 cursor-pointer"
            >
                Jabatan
                {column.getIsSorted() === "asc" ? <ChevronUp /> : column.getIsSorted() === "desc" ? <ChevronDown /> : <ChevronsUpDown />}
            </button>
        ),
        cell: ({ row }) => (
            <div className="flex items-center">
                <a
                    className="px-2 py-1 border dark:border-zinc-700 rounded text-left hover:bg-gray-100 dark:hover:bg-zinc-800"
                    href={`products/${row.original.id}`}
                >
                    {tipePekerja(row.original.jabatan)}
                </a>
            </div>
        ),
    },
    {
        accessorKey: "upah",
        header: ({ column }) => (
            <button
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                className="font-semibold flex items-center gap-1 cursor-pointer"
            >
                Upah
                {column.getIsSorted() === "asc" ? <ChevronUp /> : column.getIsSorted() === "desc" ? <ChevronDown /> : <ChevronsUpDown />}
            </button>
        ),
    },
    {
        accessorKey: "wa",
        header: ({ column }) => (
            <button
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                className="font-semibold flex items-center gap-1 cursor-pointer"
            >
                Whatsapp
                {column.getIsSorted() === "asc" ? <ChevronUp /> : column.getIsSorted() === "desc" ? <ChevronDown /> : <ChevronsUpDown />}
            </button>
        ),
    },
];

export default function EmployeesPage() {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [globalFilter, setGlobalFilter] = useState("");
    const [pekerja, setPekerja] = useState<Pekerja[]>([]);
    const [activeFilter, setActiveFilter] = useState<number>(0);
    const today = new Date();

    useEffect(() => {
        axios.get('/api/pekerja')
            .then((response) => {
                setPekerja(response.data.data);
            })
            .catch((error) => {
                console.error('Error fetching produk:', error);
            });
    }, []);

    const filteredData = useMemo(() => {
        if (activeFilter === 0) {
            return pekerja;
        }
        return pekerja.filter(item => item.jabatan === activeFilter);
    }, [pekerja, activeFilter]);

    const table = useReactTable({
        data: filteredData,
        columns,
        state: {
            sorting,
            globalFilter,
        },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
    });

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Pekerja" />
            <div className='p-4'>
                <div className="flex gap-4 mb-4">
                    <div className="w-full">
                        <input
                            type="text"
                            placeholder="Cari Product..."
                            value={globalFilter ?? ""}
                            onChange={(e) => setGlobalFilter(e.target.value)}
                            className="w-full px-3 py-1.5 border rounded-lg shadow-sm focus:outline-none focus:ring focus:border-blue-300"
                        />
                    </div>
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline">Tambah</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <form onSubmit={(e) => {
                                e.preventDefault();
                                const formData = new FormData(e.currentTarget);
                                const data = {
                                    sku: formData.get('sku') as string,
                                    nama: formData.get('nama') as string,
                                    harga: formData.get('harga') as string,
                                    deskripsi: formData.get('deskripsi') as string,
                                    bahan: formData.get('bahan') as string,
                                    status: formData.get('status') as string,
                                };
                                
                                axios.post('/api/pekerja', data)
                                    .then(response => {
                                        console.log('Product created successfully:', response.data);
                                        // Optionally, you can add code to update the UI or notify the user
                                        window.location.reload();
                                    })
                                    .catch(error => {
                                        console.error('There was an error creating the product:', error);
                                        // Optionally, you can add code to notify the user of the error
                                    });
                            }}>
                                <DialogHeader>
                                    <DialogTitle>Tambah</DialogTitle>
                                    <DialogDescription>
                                        Silakan masukkan informasi pekerja.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid grid-cols-2 gap-4 my-6">
                                    <div className="grid gap-3">
                                        <Label htmlFor="nama">Nama</Label>
                                        <Input id="nama" name="nama" placeholder='Masukkan nama pekerja' />
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="jabatan">Jabatan</Label>
                                        <select id="jabatan" name="jabatan" className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm" defaultValue="">
                                            <option value="" disabled>Pilih jabatan</option>
                                            <option value={1}>Kepala Produksi</option>
                                            <option value={2}>Tukang Potong</option>
                                            <option value={3}>Tukang Jahit</option>
                                            <option value={4}>Tukang Lipat</option>
                                        </select>
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="upah">Upah</Label>
                                        <Input id="upah" name="upah" type="number" placeholder='Masukan nominal upah' />
                                    </div>
                                    <div className="grid gap-3">
                                        <Label htmlFor="wa">No. Whatsapp</Label>
                                        <Input id="wa" name="wa" placeholder='Nomor WA Pekerja' />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <DialogClose asChild>
                                        {/* <Button variant="outline"></Button> */}
                                    </DialogClose>
                                    <Button type="submit" className='cursor-pointer'>Simpan</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
                <div className="mb-4">
                    Filter
                    <div className="relative inline-block">
                        <select
                            value={activeFilter}
                            onChange={(e) => setActiveFilter(Number(e.target.value))}
                            className="appearance-none bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 rounded-md py-2 pl-3 pr-10 text-sm font-medium text-gray-700 dark:text-gray-200 shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        >
                            <option value={0}>Semua</option>
                            <option value={1}>Kepala Produksi</option>
                            <option value={2}>Potong</option>
                            <option value={3}>Jahit</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-gray-200">
                            <ChevronsUpDown className="h-4 w-4" />
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto rounded-lg shadow">
                    <table className="min-w-full bg-white dark:bg-zinc-950 border border-gray-200 rounded-lg">
                        <thead className="bg-gray-100 dark:bg-zinc-950">
                            {table.getHeaderGroups().map((headerGroup) => (
                                <tr key={headerGroup.id}>
                                    {headerGroup.headers.map((header) => (
                                        <th
                                            key={header.id}
                                            className="px-4 py-2 text-left border-b font-semibold"
                                        >
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(header.column.columnDef.header, header.getContext())}
                                        </th>
                                    ))}
                                </tr>
                            ))}
                        </thead>
                        <tbody>
                            {table.getRowModel().rows.length > 0 ? (
                                table.getRowModel().rows.map((row) => (
                                    <tr key={row.id} className="hover:bg-gray-50 dark:hover:bg-zinc-800">
                                        {row.getVisibleCells().map((cell) => (
                                            <td key={cell.id} className="px-4 py-2 border-b">
                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={columns.length}
                                        className="text-center py-4 text-gray-500"
                                    >
                                        Tidak ada data
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="flex items-center justify-between mt-4">
                    <div className="text-sm text-gray-600">
                        Halaman {table.getState().pagination.pageIndex + 1} dari{" "}
                        {table.getPageCount()}
                    </div>
                    <div className="flex gap-2">
                        <button
                            className="px-3 py-1 border rounded disabled:opacity-50 cursor-pointer"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                        >
                            Prev
                        </button>
                        <button
                            className="px-3 py-1 border rounded disabled:opacity-50 cursor-pointer"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </AppLayout>
    )
}
