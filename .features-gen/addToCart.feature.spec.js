// Generated from: src\test\features\addToCart.feature
import { test } from "../src/test/fixtures/bddTest.ts";

test.describe('Add products to cart', () => {

  test.beforeEach('Background', async ({ Given, And }, testInfo) => { if (testInfo.error) return;
    await Given('User navigates to the application'); 
    await And('User click on the login link'); 
  });
  
  test.describe('Authenticated Users - Add to cart', () => {

    test('Example #1', { tag: ['@add'] }, async ({ When, Then, And }) => { 
      await And('User enter the username as "ortoni"'); 
      await And('User enter the password as "pass1234$"'); 
      await And('User click on the login button'); 
      await When('user search for a "Roomies"'); 
      await And('user add the book to the cart'); 
      await Then('the cart badge should get updated'); 
    });

    test('Example #2', { tag: ['@add'] }, async ({ When, Then, And }) => { 
      await And('User enter the username as "ortonikc"'); 
      await And('User enter the password as "pass1234"'); 
      await And('User click on the login button'); 
      await When('user search for a "The Simple Wild"'); 
      await And('user add the book to the cart'); 
      await Then('the cart badge should get updated'); 
    });

  });

  test('UnAuthenticated User - Add to cart', { tag: ['@fail'] }, async ({ When, Then, And }) => { 
    test.fail();
    await When('user search for a "All of Us with Wings"'); 
    await And('user add the book to the cart'); 
    await Then('the cart badge should get updated'); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('src\\test\\features\\addToCart.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
  $world: [({ world }, use) => use(world), { scope: 'test', box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":13,"pickleLine":18,"tags":["@add"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User navigates to the application","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And User click on the login link","isBg":true,"stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"And User enter the username as \"ortoni\"","stepMatchArguments":[{"group":{"start":27,"value":"\"ortoni\"","children":[{"start":28,"value":"ortoni","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And User enter the password as \"pass1234$\"","stepMatchArguments":[{"group":{"start":27,"value":"\"pass1234$\"","children":[{"start":28,"value":"pass1234$","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"And User click on the login button","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When user search for a \"Roomies\"","stepMatchArguments":[{"group":{"start":18,"value":"\"Roomies\"","children":[{"start":19,"value":"Roomies","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And user add the book to the cart","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then the cart badge should get updated","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":19,"tags":["@add"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User navigates to the application","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And User click on the login link","isBg":true,"stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"And User enter the username as \"ortonikc\"","stepMatchArguments":[{"group":{"start":27,"value":"\"ortonikc\"","children":[{"start":28,"value":"ortonikc","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"And User enter the password as \"pass1234\"","stepMatchArguments":[{"group":{"start":27,"value":"\"pass1234\"","children":[{"start":28,"value":"pass1234","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":25,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"And User click on the login button","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When user search for a \"The Simple Wild\"","stepMatchArguments":[{"group":{"start":18,"value":"\"The Simple Wild\"","children":[{"start":19,"value":"The Simple Wild","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":27,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And user add the book to the cart","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then the cart badge should get updated","stepMatchArguments":[]}]},
  {"pwTestLine":33,"pickleLine":22,"tags":["@fail"],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given User navigates to the application","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And User click on the login link","isBg":true,"stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"When user search for a \"All of Us with Wings\"","stepMatchArguments":[{"group":{"start":18,"value":"\"All of Us with Wings\"","children":[{"start":19,"value":"All of Us with Wings","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":36,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"And user add the book to the cart","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"Then the cart badge should get updated","stepMatchArguments":[]}]},
]; // bdd-data-end