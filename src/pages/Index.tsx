import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AddressForm from "@/components/AddressForm";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
        <AddressForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
