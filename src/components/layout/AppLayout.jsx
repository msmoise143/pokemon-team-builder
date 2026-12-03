import { Outlet } from 'react-router';

// The layout shared by every page. <Outlet /> is where the current page renders.
// Temporary: step 1.8 adds the skip link, header, <main> and footer around it.
export default function AppLayout() {
  return <Outlet />;
}
