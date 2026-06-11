https://playwright.dev/docs/test-agents

Creating the agent planner, generater, healer build in agent of pw

1. npx install playwright@late 
2. npx playwright init-agens --loop for 
Start with adding Playwright Test Agent definitions to your project using the init-agents command. These definitions should be regenerated whenever Playwright is updated to pick up new tools and instructions.

3. if we want to run the test plan for specific page, first navigate to that page via automation script, 
when you give prompt to generate a TP, first see.spec.ts will execute and 

seed.spec.ts is a context file 
--------
control+shit+p
MCP- open user configuration 

mcp.json should have mcp of playwright . 

------
To start mcp server manually 
npx -y @playwright/mcp@latest

------
makre sure browsers are installed. 
npx playwright install
