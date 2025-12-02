import * as assert from 'assert';
import {
    centroid, distance, distanceMoreThan, sameLocation, squaredDistance
  } from './locations';


describe('locations', function() {

  it('sameLocations', function() {
    assert.strictEqual(sameLocation({x: 0, y: 0}, {x: 0, y: 0}), true);
    assert.strictEqual(sameLocation({x: 0, y: 1}, {x: 0, y: 1}), true);
    assert.strictEqual(sameLocation({x: 1, y: 0}, {x: 1, y: 0}), true);
    assert.strictEqual(sameLocation({x: 1, y: 1}, {x: 1, y: 1}), true);

    assert.strictEqual(sameLocation({x: 0, y: 0}, {x: 0, y: 1}), false);
    assert.strictEqual(sameLocation({x: 0, y: 0}, {x: 1, y: 0}), false);
    assert.strictEqual(sameLocation({x: 0, y: 0}, {x: 1, y: 1}), false);

    assert.strictEqual(sameLocation({x: 0, y: 1}, {x: 0, y: 0}), false);
    assert.strictEqual(sameLocation({x: 0, y: 1}, {x: 1, y: 0}), false);
    assert.strictEqual(sameLocation({x: 0, y: 1}, {x: 1, y: 1}), false);

    assert.strictEqual(sameLocation({x: 1, y: 0}, {x: 0, y: 0}), false);
    assert.strictEqual(sameLocation({x: 1, y: 0}, {x: 0, y: 1}), false);
    assert.strictEqual(sameLocation({x: 1, y: 0}, {x: 1, y: 1}), false);

    assert.strictEqual(sameLocation({x: 1, y: 1}, {x: 0, y: 0}), false);
    assert.strictEqual(sameLocation({x: 1, y: 1}, {x: 0, y: 1}), false);
    assert.strictEqual(sameLocation({x: 1, y: 1}, {x: 1, y: 0}), false);
  });

  it('squaredDistance', function() {
    assert.strictEqual(squaredDistance({x: 0, y: 0}, {x: 1, y: 1}), 2);
    assert.strictEqual(squaredDistance({x: 0, y: 0}, {x: 0, y: 1}), 1);
    assert.strictEqual(squaredDistance({x: 0, y: 0}, {x: 1, y: 0}), 1);
    assert.strictEqual(squaredDistance({x: 0, y: 0}, {x: 2, y: 0}), 4);
    assert.strictEqual(squaredDistance({x: 0, y: 0}, {x: 0, y: 2}), 4);
    assert.strictEqual(squaredDistance({x: 0, y: 0}, {x: 2, y: 2}), 8);
  });

  it('distance', function() {
    assert.ok(Math.abs(distance({x: 0, y: 0}, {x: 1, y: 1}) - Math.sqrt(2)) < 1e-3);
    assert.ok(Math.abs(distance({x: 0, y: 0}, {x: 0, y: 1}) - 1) < 1e-3);
    assert.ok(Math.abs(distance({x: 0, y: 0}, {x: 1, y: 0}) - 1) < 1e-3);
    assert.ok(Math.abs(distance({x: 0, y: 0}, {x: 2, y: 0}) - 2) < 1e-3);
    assert.ok(Math.abs(distance({x: 0, y: 0}, {x: 0, y: 2}) - 2) < 1e-3);
    assert.ok(Math.abs(distance({x: 0, y: 0}, {x: 2, y: 2}) - Math.sqrt(8)) < 1e-3);
  });

  it('centroid', function() {
    assert.deepStrictEqual(centroid([{x: 0, y: 1}]), {x: 0, y: 1});
    assert.deepStrictEqual(centroid([{x: 1, y: 2}]), {x: 1, y: 2});

    assert.deepStrictEqual(centroid([{x: 0, y: 0}, {x: 1, y: 2}]), {x: 0.5, y: 1});
    assert.deepStrictEqual(centroid([{x: 0, y: 0}, {x: 1, y: 2}]), {x: 0.5, y: 1});
    assert.deepStrictEqual(centroid([{x: 0, y: 1}, {x: 1, y: 2}]), {x: 0.5, y: 1.5});
    assert.deepStrictEqual(
        centroid([{x: 0, y: 1}, {x: 1, y: 2}, {x: 2, y: 3}]), {x: 1, y: 2});
  });

  it('distanceMoreThan', function() {
    // TODO: write these in task 3

    // Statement coverage: distanceMoreThan({x: 4, y: 6}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 1) executes 1st return, 
    //                     distanceMoreThan({x: 1, y: 6}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 0) executes 2nd
    //                     distanceMoreThan({x: 1, y: 3}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 2) executes 3rd
    //                     distanceMoreThan({x: 20, y: 3}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 5) executes 4th
    //                     distanceMoreThan({x: 1, y: 1}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 1) executes 5th
    //                     distanceMoreThan({x: 1, y: 5}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 2) executes 6th
    //                     distanceMoreThan({x: 10, y: 1}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 10) executes 7th
    //                     distanceMoreThan({x: 10, y: 7}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 18) executes 8th
    //                     distanceMoreThan({x: 4, y: 3}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 18) executes 9th
    assert.deepStrictEqual(distanceMoreThan({x: 4, y: 6}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 1), true);
    assert.deepStrictEqual(distanceMoreThan({x: 1, y: 6}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 0), true);
    assert.deepStrictEqual(distanceMoreThan({x: 1, y: 3}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 1), true);
    assert.deepStrictEqual(distanceMoreThan({x: 20, y: 3}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 5), true);
    assert.deepStrictEqual(distanceMoreThan({x: 1, y: 1}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 1), true);
    assert.deepStrictEqual(distanceMoreThan({x: 1, y: 5}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 2), true);
    assert.deepStrictEqual(distanceMoreThan({x: 10, y: 1}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 10), false);
    assert.deepStrictEqual(distanceMoreThan({x: 10, y: 7}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 18), false);
    assert.deepStrictEqual(distanceMoreThan({x: 4, y: 3}, {x1: 3 , x2: 7, y1: 2, y2: 4}, 18), false);


    
    // Branch coverage: covered above, and the 1st to 9th branches are covered by the 1st 
    //                     to 9th tests above, respectively
    
    // Loop/recursion coverage, N/A  
    


  });

});
