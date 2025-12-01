<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Role;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $roles = [
            [
                'name' => 'owner',
                'display_name' => 'Owner',
                'description' => 'Pemilik perusahaan dengan akses penuh ke semua fitur',
            ],
            [
                'name' => 'kepala_gudang',
                'display_name' => 'Kepala Gudang',
                'description' => 'Mengelola inventori, stok material, dan gudang',
            ],
            [
                'name' => 'kepala_produksi',
                'display_name' => 'Kepala Produksi',
                'description' => 'Mengawasi dan mengelola seluruh proses produksi',
            ],
            [
                'name' => 'pemotong',
                'display_name' => 'Pemotong',
                'description' => 'Bertanggung jawab untuk proses pemotongan material',
            ],
            [
                'name' => 'penjahit',
                'display_name' => 'Penjahit',
                'description' => 'Bertanggung jawab untuk proses penjahitan produk',
            ],
            [
                'name' => 'finishing',
                'display_name' => 'Finishing',
                'description' => 'Bertanggung jawab untuk proses finishing produk',
            ],
        ];

        foreach ($roles as $role) {
            Role::updateOrCreate(
                ['name' => $role['name']],
                $role
            );
        }
    }
}
