<?php
namespace App\Services;
class CargoStack {
    private \SplStack $stack;

    public function __construct() { $this->stack = new \SplStack(); }

    public function push(array $bag): void {
        $this->stack->push($bag);
        // O(1) — push to top of stack
    }
    public function pop(): array {
        if ($this->stack->isEmpty()) {
            throw new \RuntimeException('StackUnderflowException: cargo hold empty');
        }
        return $this->stack->pop();
        // O(1) — LIFO: last bag loaded = first bag unloaded
    }
    public function peek(): array {
        if ($this->stack->isEmpty()) {
            throw new \RuntimeException('Stack is empty');
        }
        return $this->stack->top();
    }
    public function isEmpty(): bool { return $this->stack->isEmpty(); }
    public function size(): int     { return $this->stack->count(); }
}

// Demo usage:
// $hold = new CargoStack();
// $hold->push(['id'=>'BAG-001','weight'=>'23kg','pnr'=>'PNRABC123']);
// $hold->push(['id'=>'BAG-002','weight'=>'15kg','pnr'=>'PNRDEF456']);
// $hold->push(['id'=>'BAG-003','weight'=>'32kg','pnr'=>'PNRGHI789']);
// $bag = $hold->pop(); // BAG-003 (LIFO) -- PASS
// $bag = $hold->pop(); // BAG-002       -- PASS
// $bag = $hold->pop(); // BAG-001       -- PASS
