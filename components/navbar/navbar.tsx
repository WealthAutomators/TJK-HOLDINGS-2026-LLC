"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { company } from "@/data/company";
import { navigationLinks } from "@/data/navigation";
import { searchProducts } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();

  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled;

  const searchResults = searchQuery.length > 0 ? searchProducts(searchQuery).slice(0, 5) : [];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setMobileOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header
      className={cn(
        "fixed top-[var(--maintenance-banner-h,0px)] z-50 w-full transition-all duration-300",
        isTransparent
          ? "bg-[#FAFBFC]/80 backdrop-blur-sm"
          : "glass-panel border-b border-border/50 shadow-sm"
      )}
    >
      <Container>
        <div className="grid h-16 grid-cols-[auto_1fr_auto] items-center gap-4 lg:h-[72px] lg:gap-8">
          {/* Logo */}
          <Link href="/" className="relative z-10 shrink-0">
            <Image src="/logo/logo.svg" alt={company.name} width={180} height={48} priority />
          </Link>

          {/* Center navigation */}
          <nav className="hidden justify-center lg:flex">
            <ul className="flex items-center gap-0.5">
              {navigationLinks.map((link) => (
                <li
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className="block px-4 py-2 text-sm font-medium text-foreground transition-colors hover:text-secondary"
                  >
                    {link.label}
                  </Link>
                  {link.children && activeDropdown === link.label && (
                    <div className="absolute left-0 top-full z-50 min-w-[200px] rounded-xl glass-panel py-2 shadow-lg">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-foreground hover:bg-muted/50 hover:text-secondary"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Search + action icons */}
          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <div ref={searchRef} className="relative hidden md:block">
              <form onSubmit={handleSearchSubmit}>
                <div className="relative">
                  <button
                    type="submit"
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-secondary"
                    aria-label="Search products"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                  <Input
                    type="search"
                    placeholder="Search products..."
                    className="h-10 w-48 border-border/40 bg-white/70 pl-10 lg:ml-4 lg:w-56 xl:w-64"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setSearchOpen(true);
                    }}
                    onFocus={() => setSearchOpen(true)}
                  />
                </div>
              </form>
              {searchOpen && searchQuery.trim().length > 0 && (
                <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-xl glass-panel py-2 shadow-lg">
                  {searchResults.length > 0 ? (
                    searchResults.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.slug}`}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted/50"
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery("");
                        }}
                      >
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded border border-border">
                          <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="40px" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{product.name}</p>
                          <p className="text-xs text-muted-foreground">{formatPrice(product.salePrice ?? product.price)}</p>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-sm text-muted-foreground">
                      No products found for &quot;{searchQuery}&quot;.
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center gap-0.5 sm:gap-1 md:ml-2 md:border-l md:border-border/40 md:pl-5">
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setMobileOpen(false);
                }}
              >
                <Search className="h-5 w-5" />
              </Button>

              <Button variant="ghost" size="icon" asChild className="relative">
                <Link href="/wishlist" aria-label="Wishlist">
                  <Heart className="h-5 w-5" />
                  {wishlist.length > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
              </Button>

              <Button variant="ghost" size="icon" asChild>
                <Link href="/profile" aria-label="Account">
                  <User className="h-5 w-5" />
                </Link>
              </Button>

              <Button variant="ghost" size="icon" asChild className="relative">
                <Link href="/cart" aria-label="Cart">
                  <ShoppingBag className="h-5 w-5" />
                  {itemCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </Button>

              <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
      </Container>

      {searchOpen && (
        <div className="border-b border-border/50 glass-panel md:hidden">
          <Container className="py-3">
            <form onSubmit={handleSearchSubmit}>
              <div className="relative">
                <button
                  type="submit"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  aria-label="Search products"
                >
                  <Search className="h-4 w-4" />
                </button>
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="pl-10"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </form>
          </Container>
        </div>
      )}

      {mobileOpen && (
        <div className="border-b border-border/50 glass-panel lg:hidden">
          <Container className="py-4">
            <ul className="space-y-1">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-md px-3 py-2.5 text-sm font-medium hover:bg-muted/50"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <ul className="ml-4 mt-1 space-y-1">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted/50 hover:text-secondary"
                            onClick={() => setMobileOpen(false)}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}
