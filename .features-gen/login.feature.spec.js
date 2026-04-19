// Generated from: src\test\features\login.feature
import { test } from "../src/test/fixtures/bddTest.ts";

test.describe('User Authentication tests', () => {

  test.beforeEach('Background', async ({ Given, And }, testInfo) => { if (testInfo.error) return;
    await Given('User navigates to the application'); 
    await And('User click on the login link'); 
  });
  
  test('Login should be success', async ({ When, Then, And }) => { 
    await And('User enter the username as "ortoni11"'); 
    await And('User enter the password as "Pass1234"'); 
    await When('User click on the login button'); 
    await Then('Login should be success'); 
  });

  test('Login should not be success', async ({ Given, When, But }) => { 
    await Given('User enter the username as "koushik"'); 
    await Given('User enter the password as "Passkoushik"'); 
    await When('User click on the login button'); 
    await But('Login should fail'); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('src\\test\\features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
  $world: [({ world }, use) => use(world), { scope: 'test', box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User navigates to the application","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And User click on the login link","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"And User enter the username as \"ortoni11\"","stepMatchArguments":[{"group":{"start":27,"value":"\"ortoni11\"","children":[{"start":28,"value":"ortoni11","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"And User enter the password as \"Pass1234\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Pass1234\"","children":[{"start":28,"value":"Pass1234","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":14,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When User click on the login button","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then Login should be success","stepMatchArguments":[]}]},
  {"pwTestLine":18,"pickleLine":13,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User navigates to the application","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And User click on the login link","isBg":true,"stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":14,"keywordType":"Context","textWithKeyword":"Given User enter the username as \"koushik\"","stepMatchArguments":[{"group":{"start":27,"value":"\"koushik\"","children":[{"start":28,"value":"koushik","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":15,"keywordType":"Context","textWithKeyword":"Given User enter the password as \"Passkoushik\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Passkoushik\"","children":[{"start":28,"value":"Passkoushik","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When User click on the login button","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"But Login should fail","stepMatchArguments":[]}]},
]; // bdd-data-end