# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run lint`

Runs ESLint to perform static code analysis on the src directory.

## DevSecOps Practices

This project integrates security into the development pipeline to catch problems early.

### Static Code Analysis
- ESLint is configured for code quality checks
- Run `npm run lint` to check for issues

### Dependency Scanning
- npm audit is run during build to check for vulnerabilities
- Configured in amplify.yml preBuild phase

### Security Headers
To add security headers in AWS Amplify Console:
1. Go to your Amplify app in AWS Console
2. Navigate to Hosting → Custom headers
3. Add the following JSON configuration:

```json
[{
  "pattern": "**/*",
  "headers": [
    { "key": "Strict-Transport-Security", "value": "max-age=31536000; includeSubDomains" },
    { "key": "X-Content-Type-Options", "value": "nosniff" },
    { "key": "X-Frame-Options", "value": "DENY" }
  ]
}]
```

These headers provide protection against:
- **Strict-Transport-Security**: Forces HTTPS connections
- **X-Content-Type-Options**: Prevents MIME type sniffing attacks  
- **X-Frame-Options**: Prevents clickjacking via iframes

### Infrastructure Security
- AWS Amplify automatically creates least-privilege IAM roles for Lambda functions
- API Gateway can be protected with AWS WAF for additional security layers
- All data is encrypted in transit and at rest

## Deployment

This app is configured for deployment on AWS Amplify with the following DevSecOps practices:

1. **Static Code Analysis**: ESLint runs during build to catch code quality issues
2. **Dependency Scanning**: npm audit checks for known vulnerabilities
3. **Automated Builds**: Amplify builds the app with security checks in place

To deploy:
1. Push code to your Git repository
2. Amplify will automatically build and deploy
3. Add security headers in Amplify Console as described above

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
