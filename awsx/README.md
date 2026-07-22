# AWSx component provider upgrade reproduction

You need to be logged into AWS to run this: `aws sso login` or use ESC or similar.

## Steps

1. Check that the `package.json` looks like this (`@pulumi/awsx` should be `^2.0.0`):

```json
{
    "name": "aws-provider-upgrade-awsx",
    "main": "index.ts",
    "devDependencies": {
        "@types/node": "^18",
        "typescript": "^5.0.0"
    },
    "dependencies": {
        "@pulumi/awsx": "^2.0.0",
        "@pulumi/pulumi": "^3.113.0"
    }
}
```

2. Run `npm install`
3. Run `pulumi config set aws:region {region}` if you don't want to deploy to `eu-west-1`
4. Run `pulumi up`, select "yes" after preview and wait for update to succeed
5. Change the `@pulumi/awsx` version in the `package.json` to be `^3.0.0`:

```json
{
    "name": "aws-provider-upgrade-awsx",
    "main": "index.ts",
    "devDependencies": {
        "@types/node": "^18",
        "typescript": "^5.0.0"
    },
    "dependencies": {
        "@pulumi/awsx": "^3.0.0",
        "@pulumi/pulumi": "^3.113.0"
    }
}
```

6. Run `npm install`
7. Run `pulumi up`, select "yes" after the preview and you should see the update fail with the `* route target attribute not specified` error message
8. Run `pulumi up --refresh --run-program` without making any changes, select "yes" after the preview, and the update will succeed.
9. Destroy resources: `pulumi destroy`
