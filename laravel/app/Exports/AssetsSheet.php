<?php

namespace App\Exports;

use App\Models\Asset;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;
use PhpOffice\PhpSpreadsheet\Style\Alignment;

class AssetsSheet implements
    FromCollection,
    WithHeadings,
    WithMapping,
    ShouldAutoSize,
    WithStyles
{
    public function collection()
    {
        return Asset::with('category')
            ->select(
                'id',
                'name',
                'brand',
                'status',
                'price',
                'category_id',
                'Warranty'
            )
            ->get();
    }

    public function headings(): array
    {
        return [
            'ID',
            'Name',
            'Brand',
            'Status',
            'Price',
            'Category',
            'Warranty',
        ];
    }

    public function map($asset): array
    {
        return [
            $asset->id,
            $asset->name,
            $asset->brand,
            $this->formatStatus($asset->status),
            $asset->price,
            $asset->category?->name ?? 'No Category',
            $this->formatDate($asset->Warranty),
        ];
    }

    public function styles(Worksheet $worksheet)
    {
        return [
            '1' => [
                'font' => [
                    'bold' => true,
                    'size' => 13,
                ],
            ],

            'A:Z' => [
                'alignment' => [
                    'horizontal' => Alignment::HORIZONTAL_CENTER,
                    'vertical' => Alignment::VERTICAL_CENTER,
                    'wrapText' => true,
                ],
            ],
        ];
    }

    private function formatStatus($status)
    {
        return match ($status) {
            'available' => 'Available',
            'assigned' => 'Assigned',
            'maintenance' => 'Under Maintenance',
            default => ucfirst($status),
        };
    }

    private function formatDate($date)
    {
        return $date
            ? date('d M Y', strtotime($date))
            : null;
    }
}