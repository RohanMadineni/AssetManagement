<?php

namespace App\Exports;

use App\Exports\AssetsSheet;
use App\Exports\AttributevaluesSheet;
use Maatwebsite\Excel\Concerns\WithMultipleSheets;

class AssetsExport implements WithMultipleSheets
{
   public function sheets(): array
    {
        return [
            'Worksheet 1' => new AssetsSheet(),
            'Worksheet 2' => new AttributevaluesSheet(),
        ];
    }
}
