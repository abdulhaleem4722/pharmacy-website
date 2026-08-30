import AdminLayout from '../components/AdminLayout';

function Dashboard() {
  return (
    <AdminLayout>
      <h1 className="font-display text-3xl text-charcoal mb-2">
        Welcome back!
      </h1>
      <p className="font-body text-charcoal/60">
        Aaj ka pharmacy overview
      </p>
    </AdminLayout>
  );
}

export default Dashboard;