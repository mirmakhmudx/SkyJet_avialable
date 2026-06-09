<?php
namespace App\Services;

class FlightRerouter {
    private array $graph;
    private array $allPaths = [];

    public function __construct(array $graph) { $this->graph = $graph; }
    public function findAlternativePaths(
        string $current,
        string $destination,
        string $blockedHub,
        array  $visited = [],
        array  $path    = [],
        float  $cost    = 0.0
    ): void {
        $visited[$current] = true;
        $path[]            = $current;
        if ($current === $destination) {
            $this->allPaths[] = [
                'path'  => $path,
                'route' => implode(' -> ', $path),
                'cost'  => $cost,
                'hops'  => count($path) - 1,
            ];
            return;
        }
        foreach ($this->graph[$current] ?? [] as $neighbour) {
            $next = $neighbour['to']; $fare = $neighbour['fare'];
            // BACKTRACKING: skip blocked hub and visited nodes
            if ($next === $blockedHub || isset($visited[$next])) continue;
            // Recurse -- $visited passed by value = auto-backtrack on return
            $this->findAlternativePaths(
                $next, $destination, $blockedHub,
                $visited, $path, $cost + $fare
            );
        }
    }

    public function reroute(string $from, string $to, string $blockedHub): array {
        $this->allPaths = [];
        $this->findAlternativePaths($from, $to, $blockedHub);
        usort($this->allPaths, fn($a, $b) => $a['cost'] <=> $b['cost']);
        return [
            'from'        => $from,
            'to'          => $to,
            'blocked_hub' => $blockedHub,
            'paths_found' => count($this->allPaths),
            'paths'       => array_slice($this->allPaths, 0, 5),
        ];
    }
}
