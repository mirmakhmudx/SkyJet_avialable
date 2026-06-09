<?php
namespace App\Services;

class AVLNode {
    public float $key;
    public mixed $data;
    public ?AVLNode $left  = null;
    public ?AVLNode $right = null;
    public int $height     = 1;
    public function __construct(float $key, mixed $data) {
        $this->key = $key; $this->data = $data;
    }
}

class AVLTree {
    private ?AVLNode $root = null;
    private function height(?AVLNode $n): int { return $n ? $n->height : 0; }
    private function balance(?AVLNode $n): int {
        return $n ? $this->height($n->left) - $this->height($n->right) : 0;
    }
    private function updateHeight(AVLNode $n): void {
        $n->height = 1 + max($this->height($n->left), $this->height($n->right));
    }
    private function rotateRight(AVLNode $y): AVLNode {
        $x = $y->left; $T2 = $x->right;
        $x->right = $y; $y->left = $T2;
        $this->updateHeight($y); $this->updateHeight($x);
        return $x;
    }
    private function rotateLeft(AVLNode $x): AVLNode {
        $y = $x->right; $T2 = $y->left;
        $y->left = $x; $x->right = $T2;
        $this->updateHeight($x); $this->updateHeight($y);
        return $y;
    }
    private function insertNode(?AVLNode $node, float $key, mixed $data): AVLNode {
        if (!$node) return new AVLNode($key, $data);
        if ($key < $node->key)     $node->left  = $this->insertNode($node->left,  $key, $data);
        elseif ($key > $node->key) $node->right = $this->insertNode($node->right, $key, $data);
        else { $node->data = $data; return $node; }
        $this->updateHeight($node);
        $bf = $this->balance($node);
        if ($bf > 1  && $key < $node->left->key)  return $this->rotateRight($node);
        if ($bf < -1 && $key > $node->right->key) return $this->rotateLeft($node);
        if ($bf > 1  && $key > $node->left->key)  {
            $node->left = $this->rotateLeft($node->left);
            return $this->rotateRight($node);
        }
        if ($bf < -1 && $key < $node->right->key) {
            $node->right = $this->rotateRight($node->right);
            return $this->rotateLeft($node);
        }
        return $node;
    }
    // Range query — O(log n + k) where k = results found
    private function rangeQuery(?AVLNode $node, float $low, float $high, array &$result): void {
        if (!$node) return;
        if ($node->key > $low)  $this->rangeQuery($node->left,  $low, $high, $result);
        if ($node->key >= $low && $node->key <= $high) $result[] = $node->data;
        if ($node->key < $high) $this->rangeQuery($node->right, $low, $high, $result);
    }
    public function insert(float $key, mixed $data): void {
        $this->root = $this->insertNode($this->root, $key, $data);
    }
    public function search(float $low, float $high): array {
        $result = [];
        $this->rangeQuery($this->root, $low, $high, $result);
        return $result;
    }
    public function getHeight(): int { return $this->height($this->root); }
}
