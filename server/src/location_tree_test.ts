import * as assert from 'assert';
import { buildTree, closestInTree, findClosestInTree, NO_INFO } from './location_tree';


describe('location_tree', function() {

  it('buildTree', function() {
    assert.deepStrictEqual(buildTree([]), {kind: "empty"});

    assert.deepStrictEqual(buildTree([{x: 1, y: 1}]),
        {kind: "single", loc: {x: 1, y: 1}});
    assert.deepStrictEqual(buildTree([{x: 2, y: 2}]),
        {kind: "single", loc: {x: 2, y: 2}});

    assert.deepStrictEqual(buildTree([{x: 1, y: 1}, {x: 3, y: 3}]),
        {kind: "split", at: {x: 2, y: 2},
         nw: {kind: "single", loc: {x: 1, y: 1}},
         ne: {kind: "empty"},
         sw: {kind: "empty"},
         se: {kind: "single", loc: {x: 3, y: 3}}});
    assert.deepStrictEqual(buildTree([{x: 1, y: 3}, {x: 3, y: 1}]),
        {kind: "split", at: {x: 2, y: 2},
         nw: {kind: "empty"},
         ne: {kind: "single", loc: {x: 3, y: 1}},
         sw: {kind: "single", loc: {x: 1, y: 3}},
         se: {kind: "empty"}});

    assert.deepStrictEqual(buildTree(
        [{x: 1, y: 1}, {x: 3, y: 3}, {x: 5, y: 5}, {x: 7, y: 7}]),
        {kind: "split", at: {x: 4, y: 4},
         nw: {kind: "split", at: {x: 2, y: 2},
              nw: {kind: "single", loc: {x: 1, y: 1}},
              ne: {kind: "empty"},
              sw: {kind: "empty"},
              se: {kind: "single", loc: {x: 3, y: 3}}},
         ne: {kind: "empty"},
         sw: {kind: "empty"},
         se: {kind: "split", at: {x: 6, y: 6},
              nw: {kind: "single", loc: {x: 5, y: 5}},
              ne: {kind: "empty"},
              sw: {kind: "empty"},
              se: {kind: "single", loc: {x: 7, y: 7}}}});
    assert.deepStrictEqual(buildTree(
        [{x: 0, y: 0}, {x: 1, y: 1}, {x: 2, y: 2}, {x: 3, y: 3}, {x: 4, y: 4}]),
        {kind: "split", at: {x: 2, y: 2},
          nw: {kind: "split", at: {x: 0.5, y: 0.5},
            nw: {kind: "single", loc: {x: 0, y: 0}},
            ne: {kind: "empty"},
            sw: {kind: "empty"},
            se: {kind: "single", loc: {x: 1, y: 1}}},
          ne: {kind: "empty"},
          sw: {kind: "empty"},
          se: {kind: "split", at: {x: 3, y: 3},
              nw: {kind: "single", loc: {x: 2, y: 2}},
              ne: {kind: "empty"},
              sw: {kind: "empty"},
              se: {kind: "split", at: {x: 3.5, y: 3.5},
                nw: {kind: "single", loc: {x: 3, y: 3}},
                ne: {kind: "empty"},
                sw: {kind: "empty"},
                se: {kind: "single", loc: {x: 4, y: 4}}}}});
    assert.deepStrictEqual(buildTree(
        [{x: 1, y: 1}, {x: 3, y: 3}, {x: 5, y: 3}, {x: 7, y: 1},
         {x: 1, y: 7}, {x: 3, y: 5}, {x: 5, y: 5}, {x: 7, y: 7}]),
        {kind: "split", at: {x: 4, y: 4},
         nw: {kind: "split", at: {x: 2, y: 2},
              nw: {kind: "single", loc: {x: 1, y: 1}},
              ne: {kind: "empty"},
              sw: {kind: "empty"},
              se: {kind: "single", loc: {x: 3, y: 3}}},
         ne: {kind: "split", at: {x: 6, y: 2},
              nw: {kind: "empty"},
              sw: {kind: "single", loc: {x: 5, y: 3}},
              ne: {kind: "single", loc: {x: 7, y: 1}},
              se: {kind: "empty"}},
         sw: {kind: "split", at: {x: 2, y: 6},
              nw: {kind: "empty"},
              ne: {kind: "single", loc: {x: 3, y: 5}},
              sw: {kind: "single", loc: {x: 1, y: 7}},
              se: {kind: "empty"}},
         se: {kind: "split", at: {x: 6, y: 6},
              nw: {kind: "single", loc: {x: 5, y: 5}},
              ne: {kind: "empty"},
              sw: {kind: "empty"},
              se: {kind: "single", loc: {x: 7, y: 7}}}});
  });

  it('closestInTree', function() {
    // TODO: implement this in Task 4
    // Statement coverage: 4 main ones
    assert.deepStrictEqual(closestInTree(buildTree([{x: 2, y: 1}]), {x: 1, y: 1}, {x1: 8, x2: 10, y1: 8, y2: 10}, {loc: {x: 2, y:1}, dist: 1}),
                              {loc: {x: 2, y: 1}, dist: 1}); // first case
    assert.deepStrictEqual(closestInTree(buildTree([]), {x: 1, y: 1}, {x1: -Infinity, x2: Infinity, y1: -Infinity, y2: Infinity}, NO_INFO),
                              {loc: undefined, dist: Infinity}); // empty case
    assert.deepStrictEqual(closestInTree(buildTree([{x: 2, y: 1}]), {x: 1, y: 1}, {x1: -Infinity, x2: Infinity, y1: -Infinity, y2: Infinity}, NO_INFO),
                              {loc: {x: 2, y: 1}, dist: 1}); // single case
    assert.deepStrictEqual(closestInTree(buildTree([{x: 2, y: 1}, {x: 3, y: 3}, {x: 6, y: -6}]), {x: 4, y: -4}, {x1: -Infinity, x2: Infinity, y1: -Infinity, y2: Infinity}, {loc: {x: 3, y:3}, dist: Math.sqrt(1+49)}),
                              {loc: {x: 6, y: -6}, dist: Math.sqrt(8)}); // single case


    
    // Branch coverage: covered above, and the 1st to 9th branches are covered by the 1st 
    //                     to 9th tests above, respectively

    // why life so hard :(((

    const treeArray = [
      {x: -10, y: -10}, // NW
      {x: 10, y: -10},  // NE
      {x: -10, y: 10},  // SW
      {x: 10, y: 10}    // SE
    ];
    const tree = buildTree(treeArray);
    
  
    const bounds = { x1: -Infinity, x2: Infinity, y1: -Infinity, y2: Infinity };
  
    // NW quadrant first; next closest NE
    assert.deepStrictEqual(
      closestInTree(tree, {x: -15, y: -15}, bounds, {loc: undefined, dist: Infinity}),
      { loc: {x: -10, y: -10}, dist: Math.sqrt(50) }
    ); // 1 Reached
  
    // NW quadrant first; next closest SW
    assert.deepStrictEqual(
      closestInTree(tree, {x: -15, y: -5}, bounds, {loc: undefined, dist: Infinity}),
      { loc: {x: -10, y: -10}, dist: Math.sqrt(50) }
    ); // 2 Reached
  
    // NE quadrant first; next closest NW
    assert.deepStrictEqual(
      closestInTree(tree, {x: 15, y: -15}, bounds, {loc: undefined, dist: Infinity}),
      { loc: {x: 10, y: -10}, dist: Math.sqrt(50) }
    ); // 3 Reached
  
    // NE quadrant first; next closest SE
    assert.deepStrictEqual(
      closestInTree(tree, {x: 15, y: -5}, bounds, {loc: undefined, dist: Infinity}),
      { loc: {x: 10, y: -10}, dist: Math.sqrt(50) }
    ); // 4 Reached
  
    // SW quadrant first; next closest SE
    assert.deepStrictEqual(
      closestInTree(tree, {x: -15, y: 15}, bounds, {loc: undefined, dist: Infinity}),
      { loc: {x: -10, y: 10}, dist: Math.sqrt(50) }
    ); // 5 Reached
  

    const newTreeArray = [
      {x: -10, y: -10}, // NW
      {x: 10, y: -10},  // NE
      {x: -10, y: 10},  // SW
      {x: 10, y: 10},    // SE
      {x: -5, y: -5}
    ];
    const newTree = buildTree(newTreeArray);  

    // SW quadrant first; next closest NW
    assert.deepStrictEqual(
      closestInTree(newTree, {x: -10, y: 5}, bounds, {loc: undefined, dist: Infinity}),
      { loc: {x: -10, y: 10}, dist: Math.sqrt(25) }
    ); // 6 Reached
  
    // SE quadrant first; next closest SW
    assert.deepStrictEqual(
      closestInTree(tree, {x: 15, y: 15}, bounds, {loc: undefined, dist: Infinity}),
      { loc: {x: 10, y: 10}, dist: Math.sqrt(50) }
    ); // 7 Reached
  
    // SE quadrant first; next closest NE
    assert.deepStrictEqual(
      closestInTree(tree, {x: 15, y: 3}, bounds, {loc: undefined, dist: Infinity}),
      { loc: {x: 10, y: 10}, dist: Math.sqrt(25+49) }
    ); // 8 Reached
    


    // Loop/recursion coverage, N/A  
  });


  it('findClosestInTree', function() {
    assert.deepStrictEqual(findClosestInTree(
        buildTree([{x: 2, y: 1}]),
        [{x: 1, y: 1}]),
      [{x: 2, y: 1}, 1]);
    assert.deepStrictEqual(findClosestInTree(
        buildTree([{x: 3, y: 1}, {x: 2, y: 1}, {x: 1, y: 3}]),
        [{x: 1, y: 1}]),
      [{x: 2, y: 1}, 1]);
    assert.deepStrictEqual(findClosestInTree(
        buildTree([{x: 1, y: 1}, {x: 1, y: 5}, {x: 5, y: 1}, {x: 5, y: 5}]),
        [{x: 2, y: 1}]),
      [{x: 1, y: 1}, 1]);
    assert.deepStrictEqual(findClosestInTree(
        buildTree([{x: 1, y: 1}, {x: 1, y: 5}, {x: 5, y: 1}, {x: 5, y: 5}]),
        [{x: 2, y: 1}, {x: 4.9, y: 4.9}]),
      [{x: 5, y: 5}, Math.sqrt((5-4.9)**2+(5-4.9)**2)]);
    assert.deepStrictEqual(findClosestInTree(
        buildTree([{x: 1, y: 1}, {x: 1, y: 5}, {x: 5, y: 1}, {x: 5, y: 5}]),
        [{x: 2, y: 1}, {x: -1, y: -1}]),
      [{x: 1, y: 1}, 1]);
    assert.deepStrictEqual(findClosestInTree(
        buildTree([{x: 1, y: 1}, {x: 1, y: 5}, {x: 5, y: 1}, {x: 5, y: 5}]),
        [{x: 4, y: 1}, {x: -1, y: -1}, {x: 10, y: 10}]),
      [{x: 5, y: 1}, 1]);
  });


});
