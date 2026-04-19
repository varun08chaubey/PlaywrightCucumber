// Generated from: src\test\features\registerFeature.feature
import { test } from "../src/test/fixtures/bddTest.ts";

test.describe('Register User', () => {

  test('Register new User', { tag: ['@test'] }, async ({ Given, When, Then }) => { 
    await Given('I navigate to the register page'); 
    await When('I created a new user'); 
    await Then('I confirm user registration is success'); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('src\\test\\features\\registerFeature.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
  $world: [({ world }, use) => use(world), { scope: 'test', box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@test"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I navigate to the register page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When I created a new user","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then I confirm user registration is success","stepMatchArguments":[]}]},
]; // bdd-data-end