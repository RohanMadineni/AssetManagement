<?php

namespace App\Exports;

use App\Models\Attribute_value;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;
use PhpOffice\PhpSpreadsheet\Style\Alignment;

class AttributevaluesSheet implements
    FromCollection,
    WithHeadings,
    WithMapping,
    ShouldAutoSize,
    WithStyles
{
    public function collection()
    {
        return Attribute_value::with('asset')->select('id', 'asset_id', 'parameter_id', 'value')->get();
    }

    public function headings(): array
    {
        return [
            'Asset ID',
            'Parameter',
            'Value',
        ];
    }

    public function map($attribute_value): array
    {
        return [
            $attribute_value->asset_id,
            $attribute_value->parameter_id,
            $attribute_value->value,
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
}