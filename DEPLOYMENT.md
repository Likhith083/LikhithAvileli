# Deployment Guide for GitHub Pages

This guide will help you deploy your portfolio to GitHub Pages.

## Prerequisites

1. Make sure your repository is public
2. Ensure you have push access to the repository
3. Node.js 18+ installed locally

## Step 1: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings** tab
3. Scroll down to **Pages** section in the left sidebar
4. Under **Source**, select **GitHub Actions**
5. Click **Save**

## Step 2: Configure GitHub Actions

The repository already includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that will:

1. Build your Next.js application
2. Generate static files
3. Deploy to GitHub Pages

## Step 3: Push Changes

1. Commit and push your changes to the main branch:
```bash
git add .
git commit -m "Configure for GitHub Pages deployment with LikhithAvileli repo"
git push origin main
```

2. Go to the **Actions** tab in your repository to monitor the deployment

## Step 4: Access Your Portfolio

Once the deployment is complete, your portfolio will be available at:
`https://[your-username].github.io/LikhithAvileli`

## Troubleshooting

### Build Failures

If the build fails:

1. Check the Actions tab for error details
2. Ensure all dependencies are properly installed
3. Verify that the `next.config.ts` is correctly configured

### 404 Errors

If you get 404 errors:

1. Make sure the `basePath` in `next.config.ts` matches your repository name
2. Check that the GitHub Pages source is set to **GitHub Actions**
3. Verify the deployment completed successfully

### Custom Domain (Optional)

To use a custom domain:

1. Add a `CNAME` file in the `public` folder with your domain
2. Configure your domain's DNS settings
3. Update the `basePath` in `next.config.ts` if needed

## Local Testing

To test the build locally:

```bash
npm run build
```

The static files will be generated in the `out` directory.

## Performance Optimization

The portfolio is already optimized for:

- ✅ Static generation
- ✅ Image optimization
- ✅ SEO meta tags
- ✅ Sitemap generation
- ✅ Robots.txt
- ✅ PWA capabilities

## Monitoring

- Check the **Actions** tab for deployment status
- Monitor **Insights** tab for repository analytics
- Use **Settings > Pages** to view deployment history

## Support

If you encounter issues:

1. Check the GitHub Actions logs
2. Verify your repository settings
3. Ensure all files are properly committed
4. Contact GitHub support if needed
