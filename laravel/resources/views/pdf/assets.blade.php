<html>
<head>
    <title>Asset Report</title>
    <style>
        table{
            width: 100%;
            border-collapse: collapse;
        }
        th, td {
            border: 1px solid #000;
            padding: 8px;
            text-align: left;

        }
        th {
            background: #f2f2f2;
        }
    </style>
</head>

<body>

<h2>Asset List Report</h2>

@php
    $parameters = $assets
        ->flatMap(function ($asset) {
            return $asset->attribute_values
                ->map(function ($attributeValue) {
                    return $attributeValue->parameter;
                });
        })
        ->filter()
        ->unique('id')
        ->values();
@endphp

<table>
    <thead>
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Brand</th>
            <th>Status</th>
            <th>Price</th>
            <th>Category</th>
        </tr>
    </thead>

    <tbody>
        @foreach($assets as $asset)
            <tr>
                <td>{{ $asset->id }}</td>
                <td>{{ $asset->name }}</td>
                <td>{{ $asset->brand }}</td>
                <td>{{ $asset->status }}</td>
                <td>{{ $asset->price }}</td>
                <td>{{ $asset->category?->name }}</td>
            </tr>
        @endforeach
    </tbody>
</table>

{{-- Dynamic attribute values --}}
<h2>Asset Attribute Values</h2>

<table>

    <thead>
        <tr>
            <th>Asset ID</th>
            <th>Asset Name</th>
            <th>Parameter</th>
            <th>Value</th>
        </tr>
    </thead>

    <tbody>

        @foreach($assets as $asset)

            @foreach($asset->attribute_values as $attributeValue)

                <tr>
                    <td>{{ $asset->id }}</td>
                    <td>{{ $asset->name }}</td>
                    <td>{{ $attributeValue->parameter?->name }}</td>
                    <td>{{ $attributeValue->value }}</td>
                </tr>

            @endforeach

        @endforeach

    </tbody>

</table>

</body>
</html>