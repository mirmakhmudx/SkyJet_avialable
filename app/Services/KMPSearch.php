<?php
namespace App\Services;

class KMPSearch {
    // Build failure (partial match) table — O(m)
    public static function buildFailure(string $pattern): array {
        $m = strlen($pattern);
        $failure = array_fill(0, $m, 0);
        $j = 0;
        for ($i = 1; $i < $m; $i++) {
            while ($j > 0 && $pattern[$i] !== $pattern[$j]) $j = $failure[$j - 1];
            if ($pattern[$i] === $pattern[$j]) $j++;
            $failure[$i] = $j;
        }
        return $failure;
    }

    // KMP search — O(n + m) time, O(m) space
    public static function search(string $text, string $pattern): array {
        $text    = strtolower($text);
        $pattern = strtolower($pattern);
        $n = strlen($text); $m = strlen($pattern); $matches = [];
        if ($m === 0 || $m > $n) return $matches;
        $failure = self::buildFailure($pattern); $j = 0;
        for ($i = 0; $i < $n; $i++) {
            while ($j > 0 && $text[$i] !== $pattern[$j]) $j = $failure[$j - 1];
            if ($text[$i] === $pattern[$j]) $j++;
            if ($j === $m) { $matches[] = $i - $m + 1; $j = $failure[$j - 1]; }
        }
        return $matches;
    }

    // Search passengers by name using KMP
    public static function searchPassengers(array $passengers, string $pattern): array {
        return array_values(array_filter($passengers, function ($p) use ($pattern) {
            $fullName = strtolower($p['first_name'] . ' ' . $p['last_name']);
            return count(self::search($fullName, strtolower($pattern))) > 0;
        }));
    }
}
