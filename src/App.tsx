import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Blog from "./pages/Blog";
import Innovation from "./pages/Innovation";
import GetQuote from "./pages/GetQuote";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import AnnouncementBar from "@/components/AnnouncementBar";
import Admin from "./pages/Admin";
import { SiteConfigProvider } from "@/lib/site-config";
import SEO from "@/components/SEO";
import { AuthProvider, RequirePermission } from "@/lib/auth";
import Login from "./pages/Login";
import DynamicPage from "./pages/DynamicPage";
import Events from "./pages/Events";
import React from "react";
import AdminLoginAccess from "./pages/AdminLoginAccess";
import ScrollProgressBar from "@/components/ui/scroll-progress";
import BackToTop from "@/components/ui/back-to-top";

const queryClient = new QueryClient();

const PageTransitions: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const location = useLocation();
	return (
		<div key={location.pathname} className="animate-fade-slide">
			{children}
		</div>
	);
};

const AppRoutes = () => (
	<PageTransitions>
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/about" element={<About />} />
			<Route path="/services" element={<Services />} />
			<Route path="/portfolio" element={<Portfolio />} />
			<Route path="/blog" element={<Blog />} />
			<Route path="/innovation" element={<Innovation />} />
			<Route path="/get-quote" element={<GetQuote />} />
			<Route path="/contact" element={<Contact />} />
			<Route path="/login" element={<Login />} />
			<Route path="/events" element={<Events />} />
			<Route path="/admin-login" element={<AdminLoginAccess />} />
			<Route
				path="/admin"
				element={
					<RequirePermission perm="manageSettings">
						<Admin />
					</RequirePermission>
				}
			/>
			<Route path="/p/:slug" element={<DynamicPage />} />
			<Route path="*" element={<NotFound />} />
		</Routes>
	</PageTransitions>
);

const App = () => (
	<QueryClientProvider client={queryClient}>
		<TooltipProvider>
			<Toaster />
			<Sonner />
			<BrowserRouter>
				<AuthProvider>
					<SiteConfigProvider>
						<div className="flex flex-col min-h-screen">
						<ScrollProgressBar />
t						<BackToTop />
							<AnnouncementBar />
							<Navbar />
							<SEO />
							<main className="flex-1">
								<AppRoutes />
							</main>
							<Footer />
						</div>
					</SiteConfigProvider>
				</AuthProvider>
			</BrowserRouter>
		</TooltipProvider>
	</QueryClientProvider>
);

export default App;