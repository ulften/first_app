# first_app

A tiny tip calculator, used to practise the pull request loop.

```
npm start -- 200 15   # Tip: 30.00, Total: 230.00
npm start -- 200 15 4 # Also: Host pays: 59.00, Each guest pays: 57.00
npm test
```

Needs Node 18 or later. There is nothing to install.
When splitting, guests pay a rounded-down amount and the host pays the rest