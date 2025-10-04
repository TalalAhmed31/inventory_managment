# 🚀 SmartStock Deployment Checklist

## Pre-Deployment Verification

### ✅ Frontend Checks

- [ ] **Dependencies Installed**
  ```powershell
  npm install
  ```

- [ ] **Build Success**
  ```powershell
  npm run build
  ```

- [ ] **No Build Errors**
  - Check console for errors
  - Fix any TypeScript/ESLint warnings
  - Test production build locally

- [ ] **Environment Variables**
  - Supabase URL configured
  - Supabase Anon Key configured
  - No sensitive keys in public code

- [ ] **Routing Works**
  - All routes accessible
  - 404 page configured
  - Deep links work in production build

### ✅ Backend Checks

- [ ] **Supabase Project Ready**
  - Project created
  - Project URL obtained
  - API keys secured

- [ ] **Database Migrations**
  - [ ] Migration 001: User profiles ✓
  - [ ] Migration 002: Products ✓
  - [ ] Migration 003: Sales ✓
  - [ ] Migration 004: Purchases ✓
  - [ ] Migration 005: Alerts ✓
  - [ ] Migration 006: Views & Functions ✓

- [ ] **Tables Created**
  ```sql
  SELECT table_name FROM information_schema.tables 
  WHERE table_schema = 'public';
  ```
  Expected: user_profiles, products, sales, purchases, alerts

- [ ] **Views Created**
  ```sql
  SELECT table_name FROM information_schema.views 
  WHERE table_schema = 'public';
  ```
  Expected: daily_sales_report, product_performance, etc.

- [ ] **RLS Policies Applied**
  ```sql
  SELECT tablename, policyname FROM pg_policies 
  WHERE schemaname = 'public';
  ```
  Expected: Policies for all tables

- [ ] **Triggers Working**
  ```sql
  SELECT trigger_name, event_object_table 
  FROM information_schema.triggers 
  WHERE trigger_schema = 'public';
  ```

- [ ] **Edge Functions Deployed**
  - [ ] record-sale ✓
  - [ ] record-purchase ✓
  - [ ] generate-report ✓
  - [ ] manage-user ✓

### ✅ Authentication

- [ ] **Email Auth Enabled**
  - Supabase → Authentication → Providers → Email

- [ ] **Auth Settings Configured**
  - Site URL set
  - Redirect URLs configured
  - Email templates customized (optional)

- [ ] **Test Account Created**
  - Sign up works
  - Sign in works
  - Sign out works
  - Password reset works (if implemented)

- [ ] **Admin User Created**
  ```sql
  UPDATE user_profiles 
  SET role = 'admin' 
  WHERE email = 'admin@yourcompany.com';
  ```

### ✅ Security

- [ ] **RLS Enabled on All Tables**
  ```sql
  SELECT tablename, rowsecurity 
  FROM pg_tables 
  WHERE schemaname = 'public';
  ```
  All should show `true`

- [ ] **Service Role Key Secured**
  - Not in frontend code
  - Only in Edge Functions
  - Environment variables in production

- [ ] **Anon Key Public**
  - Safe to expose in frontend
  - RLS protects data

- [ ] **CORS Configured**
  - Edge Functions have CORS headers
  - Frontend origin whitelisted

### ✅ Testing

- [ ] **Authentication Flow**
  - Sign up new user
  - Verify email (if enabled)
  - Sign in with credentials
  - Access dashboard
  - Sign out

- [ ] **CRUD Operations**
  - Create product
  - Read products
  - Update product
  - Delete product (if admin)

- [ ] **Sales Flow**
  - Record sale
  - Check inventory decreased
  - Verify low stock alert (if applicable)
  - View sale in history

- [ ] **Purchase Flow**
  - Create purchase order (pending)
  - Update status to completed
  - Verify inventory increased
  - Check restock alert

- [ ] **Reports**
  - Generate dashboard report
  - Generate sales report
  - Generate inventory report
  - Verify data accuracy

- [ ] **User Management** (Admin)
  - Create new user
  - Update user role
  - Deactivate user
  - Test permissions

- [ ] **Realtime Updates**
  - Open two browser windows
  - Make change in one
  - Verify update in other

- [ ] **Alerts System**
  - Trigger low stock condition
  - Verify alert created
  - Dismiss/resolve alert
  - Check alert removed

### ✅ Performance

- [ ] **Database Indexes**
  - All foreign keys indexed
  - Frequently queried columns indexed
  - Check query performance

- [ ] **View Performance**
  - Test complex views
  - Verify reasonable response times
  - Add indexes if needed

- [ ] **Edge Function Performance**
  - Test with realistic data volumes
  - Check response times < 1s
  - Monitor function logs

- [ ] **Frontend Performance**
  - Lighthouse score > 90
  - First contentful paint < 2s
  - Time to interactive < 3s
  - No memory leaks

### ✅ Data Integrity

- [ ] **Test Data Added**
  ```sql
  -- Add sample products, sales, purchases
  ```

- [ ] **Foreign Keys Working**
  - Cannot delete product with sales
  - Cannot delete user with transactions

- [ ] **Constraints Working**
  - Unique SKU enforced
  - Unique email enforced
  - Check constraints validated

- [ ] **Triggers Working**
  - User profile created on signup
  - Timestamps updated automatically
  - Alerts generated appropriately

### ✅ Error Handling

- [ ] **Database Errors**
  - Duplicate SKU → Clear error message
  - Invalid foreign key → User-friendly message
  - RLS violation → Proper 403 response

- [ ] **Auth Errors**
  - Invalid credentials → Clear message
  - Expired token → Auto refresh or logout
  - Unauthorized access → Redirect to login

- [ ] **Form Validation**
  - Required fields validated
  - Number formats validated
  - Email format validated
  - Passwords meet requirements

- [ ] **Network Errors**
  - Offline detection
  - Retry logic
  - User notifications

## Deployment Steps

### Option 1: Vercel (Recommended for Frontend)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to vercel.com
   - Import GitHub repository
   - Configure build settings:
     - Framework: Vite
     - Build command: `npm run build`
     - Output directory: `dist`

3. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Note the deployment URL

4. **Update Supabase Settings**
   - Add Vercel URL to Supabase Site URL
   - Add to Redirect URLs

### Option 2: Netlify

1. **Build Project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop `dist` folder to netlify.com/drop
   - Or use Netlify CLI:
     ```bash
     npm install -g netlify-cli
     netlify deploy --prod
     ```

3. **Configure Redirects**
   Create `dist/_redirects`:
   ```
   /*    /index.html   200
   ```

### Option 3: Self-Hosted (VPS)

1. **Build Project**
   ```bash
   npm run build
   ```

2. **Upload to Server**
   ```bash
   scp -r dist/* user@server:/var/www/smartstock
   ```

3. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       root /var/www/smartstock;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

4. **SSL Certificate**
   ```bash
   certbot --nginx -d yourdomain.com
   ```

## Post-Deployment

### ✅ Verification

- [ ] **Live Site Accessible**
  - Visit deployment URL
  - Check all pages load

- [ ] **Authentication Works**
  - Sign up new user
  - Sign in
  - Access protected routes

- [ ] **Database Connected**
  - Data loads from Supabase
  - CRUD operations work
  - Realtime updates work

- [ ] **Edge Functions Accessible**
  - Test each function
  - Check function logs for errors

- [ ] **Responsive Design**
  - Test on mobile
  - Test on tablet
  - Test on desktop

- [ ] **Browser Compatibility**
  - Chrome ✓
  - Firefox ✓
  - Safari ✓
  - Edge ✓

### ✅ Monitoring Setup

- [ ] **Supabase Monitoring**
  - Enable API metrics
  - Set up alerts for errors
  - Monitor database usage

- [ ] **Frontend Monitoring**
  - Set up error tracking (Sentry)
  - Monitor performance (Web Vitals)
  - Track user analytics (optional)

- [ ] **Backup Strategy**
  - Enable Supabase daily backups
  - Download database backup
  - Document restore procedure

### ✅ Documentation

- [ ] **User Documentation**
  - Admin guide
  - User manual
  - FAQ

- [ ] **Developer Documentation**
  - API documentation ✓ (API_REFERENCE.md)
  - Setup guide ✓ (BACKEND_SETUP.md)
  - Deployment guide ✓ (this file)

- [ ] **Operational Documentation**
  - Backup/restore procedures
  - Incident response plan
  - Maintenance schedule

## Production Checklist

### ✅ Security Hardening

- [ ] Change default passwords
- [ ] Rotate API keys
- [ ] Enable 2FA for admin accounts
- [ ] Configure rate limiting
- [ ] Set up WAF (if applicable)
- [ ] Enable HTTPS only
- [ ] Configure CSP headers
- [ ] Enable audit logging

### ✅ Performance Optimization

- [ ] Enable CDN for static assets
- [ ] Configure caching headers
- [ ] Optimize images
- [ ] Minify CSS/JS (done by Vite)
- [ ] Enable gzip compression
- [ ] Database query optimization
- [ ] Add database indexes

### ✅ Scalability

- [ ] Test with realistic data volume
- [ ] Monitor database performance
- [ ] Plan for growth
- [ ] Configure auto-scaling (if needed)
- [ ] Set up load balancing (if needed)

## Troubleshooting Common Issues

### Build Fails
- Check Node.js version (18+)
- Clear `node_modules` and reinstall
- Check for TypeScript errors
- Verify all imports are correct

### Authentication Not Working
- Check Supabase credentials
- Verify site URL in Supabase settings
- Check browser localStorage
- Clear cookies and cache

### Database Queries Fail
- Check RLS policies
- Verify user authentication
- Check table permissions
- Review Supabase logs

### Edge Functions Error
- Check function deployment
- Verify environment variables
- Review function logs
- Test with correct auth headers

### Realtime Not Working
- Enable Realtime in Supabase
- Check channel configuration
- Verify RLS policies allow SELECT
- Check network connection

## Success Criteria

Your deployment is successful when:

✅ All pages load correctly  
✅ Authentication works end-to-end  
✅ CRUD operations function properly  
✅ Realtime updates working  
✅ Reports generate correctly  
✅ No console errors  
✅ Mobile responsive  
✅ Performance metrics acceptable  
✅ Security measures in place  
✅ Monitoring configured  
✅ Backups enabled  

## Support Contacts

- **Supabase Support**: https://supabase.com/support
- **Vercel Support**: https://vercel.com/support
- **Project Repository**: [Add your GitHub URL]

---

**Deployment Date**: _____________  
**Deployed By**: _____________  
**Version**: 1.0.0  
**Environment**: Production  

---

✨ **Congratulations on deploying SmartStock!** ✨