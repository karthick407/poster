"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import {
  ImagePlus,
  Download,
  Type,
  Palette,
  Layout,
  Home,
  CheckCircle2,
  SlidersHorizontal,
  Plus,
  Loader2,
  Menu,
} from "lucide-react"
import * as htmlToImage from "html-to-image"

// Template configurations
const TEMPLATES = [
  {
    id: "modern-luxury",
    name: "Modern Luxury",
    thumbnail: "/modern-luxury-real-estate.jpg",
    layout: "classic",
  },
  {
    id: "minimalist-grid",
    name: "Minimalist Grid",
    thumbnail: "/minimalist-real-estate.jpg",
    layout: "grid",
  },
  {
    id: "bold-overlay",
    name: "Bold Overlay",
    thumbnail: "/bold-real-estate-poster.jpg",
    layout: "overlay",
  },
  {
    id: "split-view",
    name: "Split View",
    thumbnail: "/modern-luxury-real-estate.jpg", // Reusing existing thumb for variety
    layout: "split",
  },
  {
    id: "bauhaus-minimal",
    name: "Bauhaus Minimal",
    thumbnail: "/minimalist-real-estate.jpg", // Reusing existing thumb for variety
    layout: "bauhaus",
  },
]

const FONT_OPTIONS = [
  { label: "Sans (Geist)", value: "font-sans", category: "sans" },
  { label: "Serif (Noto)", value: "font-serif", category: "serif" },
  { label: "Mono (Geist Mono)", value: "font-mono", category: "mono" },
  { label: "Playfair Display", value: "font-playfair", category: "serif" },
  { label: "Montserrat", value: "font-montserrat", category: "sans" },
  { label: "Oswald", value: "font-oswald", category: "sans" },
  { label: "Roboto Condensed", value: "font-roboto-condensed", category: "sans" },
  { label: "Merriweather", value: "font-merriweather", category: "serif" },
]

export default function PosterEditor() {
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0])
  const [isUploading, setIsUploading] = useState(false)
  const [posterData, setPosterData] = useState({
    title: "LUXURY APARTMENT",
    subtitle: "Stunning 3-Bedroom Penthouse with Ocean Views",
    price: "$1,250,000",
    details: "3 Beds • 2 Baths • 1,800 Sq Ft",
    contact: "Contact: (555) 0123 • www.estatereal.com",
    primaryColor: "#ffffff",
    secondaryColor: "#000000",
    accentColor: "#3b82f6",
    bgColor: "#111827",
    fontSize: 32,
    fontFamily: "font-sans",
    fontWeight: "font-bold",
    letterSpacing: 0,
    mainImage: "/luxury-apartment-exterior.jpg",
    galleryImages: ["/modern-living-room.jpg", "/modern-kitchen.jpg"],
    opacity: 100,
    borderWidth: 0,
    borderColor: "#ffffff",
  })

  const posterRef = useRef<HTMLDivElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, index?: number) => {
    console.log("[v0] File input triggered", e.target.files)
    const file = e.target.files?.[0]
    if (file) {
      setIsUploading(true)
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        console.log("[v0] Image read successfully")
        if (typeof index === "number") {
          setPosterData((prev) => {
            const newGallery = [...prev.galleryImages]
            newGallery[index] = result
            return { ...prev, galleryImages: newGallery }
          })
        } else {
          setPosterData((prev) => ({ ...prev, mainImage: result }))
        }
        setIsUploading(false)
      }
      reader.onerror = () => {
        console.error("[v0] Error reading file")
        setIsUploading(false)
      }
      reader.readAsDataURL(file)
    }
  }

  const downloadPoster = async () => {
    if (posterRef.current) {
      const dataUrl = await htmlToImage.toPng(posterRef.current, { quality: 0.95 })
      const link = document.createElement("a")
      link.download = `real-estate-poster-${Date.now()}.png`
      link.href = dataUrl
      link.click()
    }
  }

  // Helper to render controls (reused in desktop sidebar and mobile drawer)
  const EditorControls = () => (
    <Tabs defaultValue="templates" className="w-full">
      <TabsList className="grid grid-cols-5 mb-6">
        <TabsTrigger value="templates">
          <Layout className="w-4 h-4" />
        </TabsTrigger>
        <TabsTrigger value="content">
          <Type className="w-4 h-4" />
        </TabsTrigger>
        <TabsTrigger value="images">
          <ImagePlus className="w-4 h-4" />
        </TabsTrigger>
        <TabsTrigger value="style">
          <Palette className="w-4 h-4" />
        </TabsTrigger>
        <TabsTrigger value="advanced">
          <SlidersHorizontal className="w-4 h-4" />
        </TabsTrigger>
      </TabsList>

      <TabsContent value="templates" className="space-y-4">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Choose Design</h3>
        <div className="grid grid-cols-2 gap-3">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedTemplate(t)}
              className={`relative aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all ${
                selectedTemplate.id === t.id
                  ? "border-primary ring-2 ring-primary/20"
                  : "border-transparent hover:border-muted"
              }`}
            >
              <img src={t.thumbnail || "/placeholder.svg"} alt={t.name} className="object-cover w-full h-full" />
              <div className="absolute bottom-0 inset-x-0 bg-black/60 p-2 text-[10px] font-medium text-center">
                {t.name}
              </div>
              {selectedTemplate.id === t.id && (
                <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full p-0.5">
                  <CheckCircle2 className="w-3 h-3" />
                </div>
              )}
            </button>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="content" className="space-y-4">
        <div className="space-y-3">
          <Label htmlFor="title">Headline</Label>
          <Input
            id="title"
            value={posterData.title}
            onChange={(e) => setPosterData((prev) => ({ ...prev, title: e.target.value }))}
          />
        </div>
        <div className="space-y-3">
          <Label htmlFor="subtitle">Subtitle</Label>
          <Input
            id="subtitle"
            value={posterData.subtitle}
            onChange={(e) => setPosterData((prev) => ({ ...prev, subtitle: e.target.value }))}
          />
        </div>
        <div className="space-y-3">
          <Label htmlFor="price">Price</Label>
          <Input
            id="price"
            value={posterData.price}
            onChange={(e) => setPosterData((prev) => ({ ...prev, price: e.target.value }))}
          />
        </div>
        <div className="space-y-3">
          <Label htmlFor="details">Property Details</Label>
          <Input
            id="details"
            value={posterData.details}
            onChange={(e) => setPosterData((prev) => ({ ...prev, details: e.target.value }))}
          />
        </div>
        <div className="space-y-3">
          <Label htmlFor="contact">Contact Info</Label>
          <Input
            id="contact"
            value={posterData.contact}
            onChange={(e) => setPosterData((prev) => ({ ...prev, contact: e.target.value }))}
          />
        </div>
      </TabsContent>

      <TabsContent value="images" className="space-y-6">
        <div className="space-y-3">
          <Label>Main Image</Label>
          <div className="relative aspect-video rounded-lg overflow-hidden border border-dashed border-muted group cursor-pointer bg-muted/20">
            <img
              src={posterData.mainImage || "/placeholder.svg"}
              className="object-cover w-full h-full opacity-60 group-hover:opacity-100 transition-opacity"
              alt="Main poster visual"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <input
                type="file"
                accept="image/*"
                className="absolute inset-0 opacity-0 cursor-pointer z-50 w-full h-full"
                onChange={handleImageUpload}
              />
              <div className="bg-background/80 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-2 pointer-events-none">
                {isUploading ? <Loader2 className="w-3 h-3 animate-spin" /> : <ImagePlus className="w-3 h-3" />}
                {isUploading ? "Uploading..." : "Browse Photo"}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Gallery Images</Label>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() =>
                setPosterData((prev) => ({
                  ...prev,
                  galleryImages: [...prev.galleryImages, "/cozy-living-room.png"],
                }))
              }
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {posterData.galleryImages.map((img, idx) => (
              <div
                key={idx}
                className="relative aspect-square rounded-lg overflow-hidden border border-dashed border-muted group cursor-pointer bg-muted/10"
              >
                <img
                  src={img || "/placeholder.svg"}
                  className="object-cover w-full h-full opacity-60"
                  alt={`Gallery ${idx + 1}`}
                />
                <Input
                  type="file"
                  accept="image/*"
                  className="absolute inset-0 opacity-0 cursor-pointer z-10"
                  onChange={(e) => handleImageUpload(e, idx)}
                />
              </div>
            ))}
          </div>
        </div>
      </TabsContent>

      <TabsContent value="style" className="space-y-6">
        <div className="space-y-4">
          <Label>Colors</Label>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-[10px] text-muted-foreground uppercase">Text</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={posterData.primaryColor}
                  onChange={(e) => setPosterData((prev) => ({ ...prev, primaryColor: e.target.value }))}
                  className="w-8 h-8 rounded cursor-pointer border-none bg-transparent shadow-sm"
                />
                <span className="text-xs font-mono uppercase">{posterData.primaryColor}</span>
              </div>
            </div>
            <div className="space-y-2">
              <span className="text-[10px] text-muted-foreground uppercase">Background</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={posterData.bgColor}
                  onChange={(e) => setPosterData((prev) => ({ ...prev, bgColor: e.target.value }))}
                  className="w-8 h-8 rounded cursor-pointer border-none bg-transparent shadow-sm"
                />
                <span className="text-xs font-mono uppercase">{posterData.bgColor}</span>
              </div>
            </div>
            <div className="space-y-2">
              <span className="text-[10px] text-muted-foreground uppercase">Accent</span>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={posterData.accentColor}
                  onChange={(e) => setPosterData((prev) => ({ ...prev, accentColor: e.target.value }))}
                  className="w-8 h-8 rounded cursor-pointer border-none bg-transparent shadow-sm"
                />
                <span className="text-xs font-mono uppercase">{posterData.accentColor}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Label>Typography</Label>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Title Size</span>
                <span>{posterData.fontSize}px</span>
              </div>
              <Slider
                value={[posterData.fontSize]}
                min={20}
                max={80}
                step={1}
                onValueChange={([val]) => setPosterData((prev) => ({ ...prev, fontSize: val }))}
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Letter Spacing</span>
                <span>{posterData.letterSpacing}px</span>
              </div>
              <Slider
                value={[posterData.letterSpacing]}
                min={-2}
                max={10}
                step={0.5}
                onValueChange={([val]) => setPosterData((prev) => ({ ...prev, letterSpacing: val }))}
              />
            </div>
            <div className="space-y-2">
              <span className="text-xs text-muted-foreground">Font Family</span>
              <div className="grid grid-cols-2 gap-2">
                {FONT_OPTIONS.map((font) => (
                  <Button
                    key={font.value}
                    variant={posterData.fontFamily === font.value ? "default" : "outline"}
                    size="sm"
                    className="text-[10px] px-1 h-8"
                    onClick={() => setPosterData((prev) => ({ ...prev, fontFamily: font.value }))}
                  >
                    {font.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="advanced" className="space-y-6">
        <div className="space-y-4">
          <Label>Layout Settings</Label>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Main Photo Opacity</span>
                <span>{posterData.opacity}%</span>
              </div>
              <Slider
                value={[posterData.opacity]}
                min={0}
                max={100}
                step={1}
                onValueChange={([val]) => setPosterData((prev) => ({ ...prev, opacity: val }))}
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Border Width</span>
                <span>{posterData.borderWidth}px</span>
              </div>
              <Slider
                value={[posterData.borderWidth]}
                min={0}
                max={40}
                step={1}
                onValueChange={([val]) => setPosterData((prev) => ({ ...prev, borderWidth: val }))}
              />
            </div>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  )

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row h-screen overflow-hidden">
      <aside className="hidden md:flex w-96 border-r border-border p-6 flex-col gap-8 overflow-y-auto">
        <div className="flex items-center gap-2 mb-2">
          <Home className="w-6 h-6" />
          <h1 className="text-xl font-bold tracking-tight">Poster Studio</h1>
        </div>
        <EditorControls />
        <div className="mt-auto pt-6 border-t border-border">
          <Button
            className="w-full gap-2 py-6 text-lg font-semibold shadow-xl shadow-primary/10"
            onClick={downloadPoster}
          >
            <Download className="w-5 h-5" /> Download Poster
          </Button>
        </div>
      </aside>

      <header className="md:hidden flex items-center justify-between p-4 border-b border-border bg-background/80 backdrop-blur-md z-10 sticky top-0">
        <div className="flex items-center gap-2">
          <Home className="w-5 h-5" />
          <span className="font-bold">Poster Studio</span>
        </div>
        <Button size="icon" variant="ghost" onClick={downloadPoster}>
          <Download className="w-5 h-5" />
        </Button>
      </header>

      {/* Poster Preview Canvas (Centered for both) */}
      <main className="flex-1 bg-muted/30 flex items-center justify-center p-4 md:p-8 overflow-auto relative">
        <div
          ref={posterRef}
          className="aspect-[3/4] w-full max-w-[500px] md:max-w-[600px] shadow-2xl relative overflow-hidden transition-all duration-500 scale-[0.85] md:scale-100 origin-center"
          style={{
            backgroundColor: posterData.bgColor,
            color: posterData.primaryColor,
            fontFamily: posterData.fontFamily === "font-serif" ? "serif" : "var(--font-sans)",
            border: `${posterData.borderWidth}px solid ${posterData.borderColor}`,
          }}
        >
          {/* Layout: Classic */}
          {selectedTemplate.layout === "classic" && (
            <div className="h-full flex flex-col p-12">
              <div className="flex-1 rounded-lg overflow-hidden mb-8 shadow-inner border border-white/10">
                <img src={posterData.mainImage || "/placeholder.svg"} className="w-full h-full object-cover" />
              </div>
              <div className="space-y-4">
                <h1
                  style={{ fontSize: `${posterData.fontSize}px` }}
                  className="font-black leading-tight tracking-tighter uppercase italic"
                >
                  {posterData.title}
                </h1>
                <p className="text-lg opacity-80 leading-snug max-w-[90%] font-light">{posterData.subtitle}</p>
                <div className="pt-6 mt-6 border-t border-current/20 flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="text-xs font-bold tracking-widest uppercase opacity-60">Listing Price</p>
                    <p className="text-3xl font-black">{posterData.price}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-sm font-medium opacity-80">{posterData.details}</p>
                    <p className="text-xs opacity-60">{posterData.contact}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Layout: Grid */}
          {selectedTemplate.layout === "grid" && (
            <div className="h-full flex flex-col">
              <div className="grid grid-cols-2 gap-1 p-1 bg-white/5 flex-1">
                <div className="row-span-2 col-span-2 relative overflow-hidden">
                  <img src={posterData.mainImage || "/placeholder.svg"} className="w-full h-full object-cover" />
                </div>
                <div className="overflow-hidden">
                  <img src={posterData.galleryImages[0] || "/placeholder.svg"} className="w-full h-full object-cover" />
                </div>
                <div className="overflow-hidden">
                  <img src={posterData.galleryImages[1] || "/placeholder.svg"} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="p-10 space-y-4 bg-black/40 backdrop-blur-md">
                <div className="flex justify-between items-start">
                  <h1 style={{ fontSize: `${posterData.fontSize * 0.8}px` }} className="font-bold tracking-tight">
                    {posterData.title}
                  </h1>
                  <span className="bg-primary text-primary-foreground px-4 py-2 font-black text-lg">
                    {posterData.price}
                  </span>
                </div>
                <p className="text-sm opacity-70 border-l-2 border-primary pl-4 py-1 italic">{posterData.subtitle}</p>
                <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] font-bold opacity-50 pt-4">
                  <span>{posterData.details}</span>
                  <span>{posterData.contact}</span>
                </div>
              </div>
            </div>
          )}

          {/* Layout: Overlay */}
          {selectedTemplate.layout === "overlay" && (
            <div className="h-full relative">
              <img
                src={posterData.mainImage || "/placeholder.svg"}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="absolute bottom-0 inset-x-0 p-12 space-y-6 text-white">
                <div className="bg-white text-black inline-block px-4 py-1 text-sm font-black tracking-widest uppercase italic">
                  Exclusive Offer
                </div>
                <h1
                  style={{ fontSize: `${posterData.fontSize * 1.2}px` }}
                  className="font-black leading-none drop-shadow-2xl"
                >
                  {posterData.title}
                </h1>
                <p className="text-xl font-medium max-w-sm drop-shadow-md">{posterData.subtitle}</p>
                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/20">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/60">Property Value</p>
                    <p className="text-4xl font-black">{posterData.price}</p>
                  </div>
                  <div className="flex flex-col justify-end text-right">
                    <p className="text-sm font-bold">{posterData.details}</p>
                    <p className="text-xs text-white/70">{posterData.contact}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {selectedTemplate.layout === "split" && (
            <div className="h-full flex flex-row">
              <div className="w-1/2 h-full relative overflow-hidden">
                <img
                  src={posterData.mainImage || "/placeholder.svg"}
                  className="w-full h-full object-cover"
                  style={{ opacity: posterData.opacity / 100 }}
                />
              </div>
              <div className="w-1/2 h-full flex flex-col p-8 justify-center">
                <div className="w-12 h-1 mb-6" style={{ backgroundColor: posterData.accentColor }} />
                <h1
                  style={{
                    fontSize: `${posterData.fontSize * 0.9}px`,
                    letterSpacing: `${posterData.letterSpacing}px`,
                  }}
                  className="font-black leading-tight uppercase mb-4"
                >
                  {posterData.title}
                </h1>
                <p className="text-sm opacity-80 mb-8 border-l border-current pl-4">{posterData.subtitle}</p>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest opacity-50 mb-1">Price</p>
                    <p className="text-2xl font-black" style={{ color: posterData.accentColor }}>
                      {posterData.price}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {posterData.galleryImages.slice(0, 4).map((img, i) => (
                      <div key={i} className="aspect-square rounded overflow-hidden">
                        <img src={img || "/placeholder.svg"} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] opacity-60 mt-auto">{posterData.contact}</p>
                </div>
              </div>
            </div>
          )}

          {selectedTemplate.layout === "bauhaus" && (
            <div className="h-full p-10 flex flex-col">
              <div className="flex justify-between items-start mb-8">
                <h1
                  style={{
                    fontSize: `${posterData.fontSize * 1.1}px`,
                    letterSpacing: `${posterData.letterSpacing}px`,
                  }}
                  className="font-black leading-none uppercase max-w-[60%]"
                >
                  {posterData.title}
                </h1>
                <div className="text-right">
                  <p className="text-4xl font-black mb-1">{posterData.price}</p>
                  <p className="text-[10px] uppercase tracking-widest opacity-60">Value Proposition</p>
                </div>
              </div>

              <div className="flex-1 grid grid-cols-3 gap-4 mb-8">
                <div className="col-span-2 relative rounded-sm overflow-hidden border-2 border-current/10">
                  <img src={posterData.mainImage || "/placeholder.svg"} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col gap-4">
                  {posterData.galleryImages.slice(0, 2).map((img, i) => (
                    <div
                      key={i}
                      className="flex-1 relative rounded-sm overflow-hidden grayscale hover:grayscale-0 transition-all"
                    >
                      <img src={img || "/placeholder.svg"} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 items-end">
                <div className="col-span-3 space-y-2">
                  <div className="h-0.5 w-full bg-current opacity-20" />
                  <p className="text-lg font-medium">{posterData.subtitle}</p>
                  <div className="flex gap-4 text-[10px] font-bold uppercase tracking-tighter opacity-70">
                    <span>{posterData.details}</span>
                    <span style={{ color: posterData.accentColor }}>Exclusive</span>
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className="inline-block p-2 rounded-full mb-2"
                    style={{ backgroundColor: posterData.accentColor }}
                  >
                    <Home className="w-4 h-4 text-background" />
                  </div>
                  <p className="text-[9px] leading-tight opacity-50">{posterData.contact}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="md:hidden fixed bottom-6 right-6 z-20">
          <Drawer>
            <DrawerTrigger asChild>
              <Button size="icon" className="h-14 w-14 rounded-full shadow-2xl">
                <Menu className="w-6 h-6" />
              </Button>
            </DrawerTrigger>
            <DrawerContent className="max-h-[80vh]">
              <DrawerHeader className="border-b pb-4">
                <DrawerTitle>Editor Controls</DrawerTitle>
              </DrawerHeader>
              <div className="p-6 overflow-y-auto">
                <EditorControls />
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </main>
    </div>
  )
}
