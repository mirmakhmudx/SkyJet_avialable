<?php
namespace App\Services;

class BellmanFord {
    public static function shortestPaths(array $graph, string $src): array {
        $dist = [$src => 0];
        $prev = [];
        $V    = count($graph);

        // V-1 relaxation passes
        for ($i = 0; $i < $V - 1; $i++) {
            foreach ($graph as $u => $neighbours) {
                foreach ($neighbours as $edge) {
                    $alt = ($dist[$u] ?? PHP_INT_MAX) + $edge['fare'];
                    if ($alt < ($dist[$edge['to']] ?? PHP_INT_MAX)) {
                        $dist[$edge['to']] = $alt;
                        $prev[$edge['to']] = $u;
                    }
                }
            }
        }

        // V-th pass: detect negative-weight cycles
        foreach ($graph as $u => $neighbours) {
            foreach ($neighbours as $edge) {
                if (($dist[$u] ?? PHP_INT_MAX) + $edge['fare']
                    < ($dist[$edge['to']] ?? PHP_INT_MAX)) {
                    return ['error' => 'Negative cycle detected'];
                }
            }
        }

        return ['distances' => $dist, 'predecessors' => $prev];
    }
}
