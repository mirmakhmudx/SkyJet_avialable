<?php
namespace App\Services;

// MEMORY STACK — Function Call Stack Demonstration
// Shows LIFO call stack behavior in PHP during recursive backtracking

class CallStackDemo {
    // Call stack trace when findAlternativePaths() executes:
    //
    // Frame 1: findAlternativePaths('TAS','LHR','DXB',[], [], 0)
    //   --> PUSH frame: {current=TAS, cost=$0, path=[TAS]}
    //
    // Frame 2: findAlternativePaths('JFK','LHR','DXB',[TAS],[TAS],200)
    //   --> PUSH frame: {current=JFK, cost=$200, path=[TAS,JFK]}
    //
    // Frame 3: findAlternativePaths('LHR','LHR','DXB',[TAS,JFK],[TAS,JFK],560)
    //   --> destination reached! allPaths[] = [TAS->JFK->LHR, $560]
    //   --> RETURN (frame 3 POPPED)
    //
    // Frame 2 resumes: tries next neighbour of JFK...
    //   --> no more paths --> RETURN (frame 2 POPPED)
    //
    // Frame 1 resumes: tries next neighbour of TAS...
    //   --> TAS->LHR direct ($320) found --> RETURN (frame 1 POPPED)
    //
    // Stack is now EMPTY -- algorithm complete
    // allPaths sorted by cost: [TAS->LHR $320, TAS->JFK->LHR $560]
    //
    // Stack discipline: LIFO -- last frame pushed = first frame popped
    // Max stack depth: V=10 airports (well within PHP limit of 256)

    public static function demonstrateCallStack(): array {
        $log    = [];
        $depth  = 0;
        $result = [];
        // Simulates the call stack depth counter
        $push = function(string $node, float $cost) use (&$log, &$depth) {
            $depth++;
            $log[] = str_repeat('  ', $depth) . "PUSH: {$node} (cost=\${$cost}) depth={$depth}";
        };
        $pop = function(string $node) use (&$log, &$depth) {
            $log[] = str_repeat('  ', $depth) . "POP:  {$node} depth={$depth}";
            $depth--;
        };
        $push('TAS', 0);
        $push('JFK', 200);
        $push('LHR', 560);
        $result[] = 'Path found: TAS->JFK->LHR $560';
        $pop('LHR');
        $pop('JFK');
        $push('LHR', 320);
        $result[] = 'Path found: TAS->LHR $320';
        $pop('LHR');
        $pop('TAS');
        return ['log' => $log, 'paths' => $result];
    }
}
