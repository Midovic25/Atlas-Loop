import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Package,
  Truck,
  Users,
  TrendingUp,
  Leaf,
  MapPin,
  Calculator,
  Calendar,
  CheckCircle,
  ArrowRight,
  Camera,
  FileText,
  AlertCircle,
  Send,
  X,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { materials, Material, sustainabilityMetrics } from '@/lib/materials';
import { categories } from '@/lib/translations';
import { findSimilarMaterials } from '@/lib/ai-recommendation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AIRecommendations from '@/components/AIRecommendations';
import { Button } from '@/components/ui/button';

const Index = () => {
  const { t, lang } = useLanguage();
  const footerRef = useRef<HTMLElement>(null);

  const [userType, setUserType] = useState<'buyer' | 'seller' | 'transporter'>('buyer');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);
  const [showCollectionModal, setShowCollectionModal] = useState(false);
  const [matchingResults, setMatchingResults] = useState<Material[]>([]);
  const [showSubmissionSuccess, setShowSubmissionSuccess] = useState(false);

  const [sellerForm, setSellerForm] = useState({
    materialName: '',
    category: 'plastic',
    quantity: '',
    unit: 'ton',
    price: '',
    location: '',
    description: '',
    image: null as string | null,
  });

  const [transporterForm, setTransporterForm] = useState({
    companyName: '',
    vehicleType: '',
    capacity: '',
    coverage: '',
    pricePerKm: '',
    phone: '',
    description: '',
    documents: null as FileList | null,
  });

  const scrollToFooter = () => {
    footerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredMaterials = materials.filter((m) => {
    const matchCategory = selectedCategory === 'all' || m.category === selectedCategory;
    const matchSearch =
      searchTerm === '' ||
      m.name[lang].toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  useEffect(() => {
    if (selectedMaterial) {
      const matches = findSimilarMaterials(selectedMaterial);
      setMatchingResults(matches);
    }
  }, [selectedMaterial]);

  const handleSellerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSubmissionSuccess(true);
    setSellerForm({
      materialName: '',
      category: 'plastic',
      quantity: '',
      unit: 'ton',
      price: '',
      location: '',
      description: '',
      image: null,
    });
  };

  const handleTransporterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSubmissionSuccess(true);
    setTransporterForm({
      companyName: '',
      vehicleType: '',
      capacity: '',
      coverage: '',
      pricePerKm: '',
      phone: '',
      description: '',
      documents: null,
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSellerForm({ ...sellerForm, image: URL.createObjectURL(file) });
    }
  };

  const CollectionModal = () => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-xl p-6 max-w-md w-full shadow-2xl border border-border">
        <h3 className="text-xl font-bold mb-4 text-primary">{t.scheduleCollection}</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">{t.collectionDate}</label>
            <input type="date" className="w-full border border-input rounded-lg p-2 bg-background" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">{t.location}</label>
            <input
              type="text"
              placeholder="Casablanca, Zone Industrielle"
              className="w-full border border-input rounded-lg p-2 bg-background"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">{t.quantity}</label>
            <input type="number" placeholder="5" className="w-full border border-input rounded-lg p-2 bg-background" />
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setShowCollectionModal(false)} className="flex-1">
              {t.cancel}
            </Button>
            <Button onClick={() => setShowCollectionModal(false)} className="flex-1">
              {t.confirm}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const MaterialDetailModal = () => {
    if (!selectedMaterial) return null;

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-card rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-border">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-bold text-primary">{selectedMaterial.name[lang]}</h3>
            <button
              onClick={() => setSelectedMaterial(null)}
              className="p-1 hover:bg-muted rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="mb-6">
            <img
              src={selectedMaterial.image}
              alt={selectedMaterial.name[lang]}
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                <span className="font-medium">{t.quantity}:</span>
                <span>
                  {selectedMaterial.quantity} {t[selectedMaterial.unit]}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="font-medium">{t.location}:</span>
                <span>
                  {selectedMaterial.location} ({selectedMaterial.distance} km)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-primary" />
                <span className="font-medium">{t.price}:</span>
                <span className="text-lg font-bold">
                  {selectedMaterial.price} {t.dh}
                </span>
              </div>
              <div className="bg-secondary p-3 rounded-lg">
                <div className="text-sm text-primary">{t.suggestedPrice}</div>
                <div className="text-xl font-bold text-primary">
                  {selectedMaterial.suggestedPrice} {t.dh}
                </div>
                <div className="text-xs text-muted-foreground">{t.marketPrice}</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-atlas-blue/10 p-4 rounded-lg border border-atlas-blue/20">
                <div className="flex items-center gap-2 mb-2">
                  <Leaf className="w-5 h-5 text-atlas-blue" />
                  <span className="font-medium">{t.sustainability}</span>
                </div>
                <div className="text-2xl font-bold text-atlas-blue">
                  {selectedMaterial.co2Saved} {t.ton} CO₂
                </div>
                <div className="text-sm text-atlas-blue/80">{t.co2Saved}</div>
              </div>
              <div className="bg-atlas-orange/10 p-4 rounded-lg border border-atlas-orange/20">
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-atlas-orange" />
                  <span className="font-medium">{t.optimization}</span>
                </div>
                <div className="text-sm mt-2 text-atlas-orange">
                  {t.estimatedCost}: {Math.round(selectedMaterial.distance * 25)} {t.dh}
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-bold mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              {t.localMatching}
            </h4>
            <div className="space-y-2">
              {matchingResults.map((m) => (
                <div
                  key={m.id}
                  className="border border-border rounded-lg p-3 hover:bg-secondary cursor-pointer transition-colors"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">{m.name[lang]}</div>
                      <div className="text-sm text-muted-foreground">
                        {m.location} - {m.distance} km
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-primary">
                        {m.price} {t.dh}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {m.quantity} {t[m.unit]}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button onClick={() => setShowCollectionModal(true)} className="flex-1">
              <Calendar className="w-5 h-5 mr-2" />
              {t.bookCollection}
            </Button>
            <Button variant="outline" className="flex-1">
              <Users className="w-5 h-5 mr-2" />
              {t.contact}
            </Button>
          </div>
        </div>
      </div>
    );
  };

  const SuccessMessage = () => (
    <div className="max-w-2xl mx-auto">
      <div className="bg-card rounded-xl shadow-lg p-8 text-center border border-border">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-12 h-12 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-primary mb-2">{t.submissionSuccess}</h3>
        <p className="text-muted-foreground mb-6">{t.reviewMessage}</p>
        <Button onClick={() => setShowSubmissionSuccess(false)}>{t.backToForm}</Button>
      </div>
    </div>
  );

  const SellerInterface = () => {
    if (showSubmissionSuccess) return <SuccessMessage />;

    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-card rounded-xl shadow-lg p-6 mb-6 border border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-primary">{t.sellerTitle}</h2>
              <p className="text-muted-foreground">{t.sellerSubtitle}</p>
            </div>
          </div>

          <div className="bg-atlas-blue/10 border-l-4 border-atlas-blue p-4 mb-6 rounded-r-lg">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-atlas-blue mt-0.5" />
              <p className="text-sm text-atlas-blue">
                {lang === 'fr'
                  ? 'Votre offre sera examinée par notre équipe sous 48h. Vous recevrez une notification par email.'
                  : 'سيتم فحص عرضك من قبل فريقنا خلال 48 ساعة. ستتلقى إشعارًا عبر البريد الإلكتروني.'}
              </p>
            </div>
          </div>

          <form onSubmit={handleSellerSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t.materialName} <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={sellerForm.materialName}
                  onChange={(e) => setSellerForm({ ...sellerForm, materialName: e.target.value })}
                  className="w-full border border-input rounded-lg p-2 bg-background focus:ring-2 focus:ring-primary"
                  placeholder={lang === 'fr' ? 'Ex: Plastique PET' : 'مثال: بلاستيك PET'}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t.category} <span className="text-destructive">*</span>
                </label>
                <select
                  required
                  value={sellerForm.category}
                  onChange={(e) => setSellerForm({ ...sellerForm, category: e.target.value })}
                  className="w-full border border-input rounded-lg p-2 bg-background focus:ring-2 focus:ring-primary"
                >
                  {categories
                    .filter((c) => c.id !== 'all')
                    .map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name[lang]}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t.quantity} <span className="text-destructive">*</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    required
                    value={sellerForm.quantity}
                    onChange={(e) => setSellerForm({ ...sellerForm, quantity: e.target.value })}
                    className="flex-1 border border-input rounded-lg p-2 bg-background focus:ring-2 focus:ring-primary"
                    placeholder="5"
                  />
                  <select
                    value={sellerForm.unit}
                    onChange={(e) => setSellerForm({ ...sellerForm, unit: e.target.value })}
                    className="border border-input rounded-lg p-2 bg-background focus:ring-2 focus:ring-primary"
                  >
                    <option value="ton">{t.ton}</option>
                    <option value="kg">{t.kg}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t.pricePerUnit} ({t.dh}) <span className="text-destructive">*</span>
                </label>
                <input
                  type="number"
                  required
                  value={sellerForm.price}
                  onChange={(e) => setSellerForm({ ...sellerForm, price: e.target.value })}
                  className="w-full border border-input rounded-lg p-2 bg-background focus:ring-2 focus:ring-primary"
                  placeholder="3500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {t.location} <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                required
                value={sellerForm.location}
                onChange={(e) => setSellerForm({ ...sellerForm, location: e.target.value })}
                className="w-full border border-input rounded-lg p-2 bg-background focus:ring-2 focus:ring-primary"
                placeholder="Casablanca"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {t.uploadImage} <span className="text-destructive">*</span>
              </label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  required={!sellerForm.image}
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  {sellerForm.image ? (
                    <div>
                      <img src={sellerForm.image} alt="Preview" className="max-h-48 mx-auto rounded-lg mb-2" />
                      <p className="text-sm text-primary">
                        {lang === 'fr' ? 'Cliquez pour changer' : 'انقر للتغيير'}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">
                        {lang === 'fr' ? 'Cliquez pour ajouter une photo' : 'انقر لإضافة صورة'}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {lang === 'fr' ? 'JPG, PNG (Max 5MB)' : 'JPG, PNG (الحد الأقصى 5 ميجابايت)'}
                      </p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {t.description} <span className="text-muted-foreground text-xs">({t.optional})</span>
              </label>
              <textarea
                value={sellerForm.description}
                onChange={(e) => setSellerForm({ ...sellerForm, description: e.target.value })}
                rows={4}
                className="w-full border border-input rounded-lg p-2 bg-background focus:ring-2 focus:ring-primary"
                placeholder={lang === 'fr' ? 'Décrivez votre matière...' : 'صف المادة الخاصة بك...'}
              />
            </div>

            <Button type="submit" className="w-full" size="lg">
              <Send className="w-5 h-5 mr-2" />
              {t.submit}
            </Button>
          </form>
        </div>
      </div>
    );
  };

  const TransporterInterface = () => {
    if (showSubmissionSuccess) return <SuccessMessage />;

    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-card rounded-xl shadow-lg p-6 mb-6 border border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-atlas-blue/10 rounded-lg flex items-center justify-center">
              <Truck className="w-6 h-6 text-atlas-blue" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-atlas-blue">{t.transporterTitle}</h2>
              <p className="text-muted-foreground">{t.transporterSubtitle}</p>
            </div>
          </div>

          <div className="bg-atlas-blue/10 border-l-4 border-atlas-blue p-4 mb-6 rounded-r-lg">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-atlas-blue mt-0.5" />
              <p className="text-sm text-atlas-blue">
                {lang === 'fr'
                  ? 'Votre demande sera vérifiée. Préparez vos documents (licence de transport, assurance).'
                  : 'سيتم التحقق من طلبك. قم بإعداد مستنداتك (رخصة النقل، التأمين).'}
              </p>
            </div>
          </div>

          <form onSubmit={handleTransporterSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t.companyName} <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={transporterForm.companyName}
                  onChange={(e) => setTransporterForm({ ...transporterForm, companyName: e.target.value })}
                  className="w-full border border-input rounded-lg p-2 bg-background focus:ring-2 focus:ring-atlas-blue"
                  placeholder={lang === 'fr' ? 'Nom de votre entreprise' : 'اسم شركتك'}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t.phone} <span className="text-destructive">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={transporterForm.phone}
                  onChange={(e) => setTransporterForm({ ...transporterForm, phone: e.target.value })}
                  className="w-full border border-input rounded-lg p-2 bg-background focus:ring-2 focus:ring-atlas-blue"
                  placeholder="+212 6XX XXX XXX"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t.vehicleType} <span className="text-destructive">*</span>
                </label>
                <select
                  required
                  value={transporterForm.vehicleType}
                  onChange={(e) => setTransporterForm({ ...transporterForm, vehicleType: e.target.value })}
                  className="w-full border border-input rounded-lg p-2 bg-background focus:ring-2 focus:ring-atlas-blue"
                >
                  <option value="">{lang === 'fr' ? 'Sélectionner' : 'اختر'}</option>
                  <option value="camion">{lang === 'fr' ? 'Camion' : 'شاحنة'}</option>
                  <option value="camionnette">{lang === 'fr' ? 'Camionnette' : 'شاحنة صغيرة'}</option>
                  <option value="semi">{lang === 'fr' ? 'Semi-remorque' : 'شبه مقطورة'}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t.capacity} ({t.ton}) <span className="text-destructive">*</span>
                </label>
                <input
                  type="number"
                  required
                  value={transporterForm.capacity}
                  onChange={(e) => setTransporterForm({ ...transporterForm, capacity: e.target.value })}
                  className="w-full border border-input rounded-lg p-2 bg-background focus:ring-2 focus:ring-atlas-blue"
                  placeholder="10"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t.coverage} <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={transporterForm.coverage}
                  onChange={(e) => setTransporterForm({ ...transporterForm, coverage: e.target.value })}
                  className="w-full border border-input rounded-lg p-2 bg-background focus:ring-2 focus:ring-atlas-blue"
                  placeholder="Casablanca, Rabat, Tanger"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {t.pricePerKm} ({t.dh}/km) <span className="text-destructive">*</span>
                </label>
                <input
                  type="number"
                  required
                  value={transporterForm.pricePerKm}
                  onChange={(e) => setTransporterForm({ ...transporterForm, pricePerKm: e.target.value })}
                  className="w-full border border-input rounded-lg p-2 bg-background focus:ring-2 focus:ring-atlas-blue"
                  placeholder="25"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {t.uploadDocs} <span className="text-destructive">*</span>
              </label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-atlas-blue transition-colors">
                <input
                  type="file"
                  accept=".pdf,.jpg,.png"
                  required={!transporterForm.documents}
                  multiple
                  onChange={(e) => setTransporterForm({ ...transporterForm, documents: e.target.files })}
                  className="hidden"
                  id="docs-upload"
                />
                <label htmlFor="docs-upload" className="cursor-pointer">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">
                    {lang === 'fr' ? 'Cliquez pour ajouter vos documents' : 'انقر لإضافة مستنداتك'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {lang === 'fr' ? 'PDF, JPG, PNG (Max 10MB)' : 'PDF, JPG, PNG (الحد الأقصى 10 ميجابايت)'}
                  </p>
                  {transporterForm.documents && (
                    <p className="text-sm text-atlas-blue mt-2">
                      {transporterForm.documents.length}{' '}
                      {lang === 'fr' ? 'fichier(s) sélectionné(s)' : 'ملف (ملفات) محدد'}
                    </p>
                  )}
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {t.description} <span className="text-muted-foreground text-xs">({t.optional})</span>
              </label>
              <textarea
                value={transporterForm.description}
                onChange={(e) => setTransporterForm({ ...transporterForm, description: e.target.value })}
                rows={4}
                className="w-full border border-input rounded-lg p-2 bg-background focus:ring-2 focus:ring-atlas-blue"
                placeholder={lang === 'fr' ? 'Parlez-nous de votre service...' : 'أخبرنا عن خدمتك...'}
              />
            </div>

            <Button type="submit" className="w-full bg-atlas-blue hover:bg-atlas-blue/90" size="lg">
              <Send className="w-5 h-5 mr-2" />
              {t.submit}
            </Button>
          </form>
        </div>
      </div>
    );
  };

  const BuyerInterface = () => (
    <>
      {/* Sustainability Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          {
            icon: Leaf,
            label: t.co2Saved,
            value: `${sustainabilityMetrics.totalCO2Saved} ${t.ton}`,
            gradient: 'from-primary to-atlas-emerald',
          },
          {
            icon: Package,
            label: t.wasteReduced,
            value: `${sustainabilityMetrics.wasteRecycled} ${t.ton}`,
            gradient: 'from-atlas-blue to-cyan-500',
          },
          {
            icon: Users,
            label: t.partners,
            value: sustainabilityMetrics.activePartners.toString(),
            gradient: 'from-purple-500 to-pink-500',
          },
          {
            icon: TrendingUp,
            label: t.localMatching,
            value: `${sustainabilityMetrics.localMatches}%`,
            gradient: 'from-atlas-orange to-red-500',
          },
        ].map(({ icon: Icon, label, value, gradient }, idx) => (
          <div
            key={idx}
            className="bg-card rounded-xl p-5 shadow-md hover:shadow-lg transition-all border border-border"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className={`w-12 h-12 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md`}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="text-3xl font-bold text-foreground mb-1">{value}</div>
            <div className="text-sm text-muted-foreground">{label}</div>
          </div>
        ))}
      </div>

      {/* AI Recommendations */}
      <div className="mb-8">
        <AIRecommendations onSelectMaterial={setSelectedMaterial} />
      </div>

      {/* Search and Filters */}
      <div className="bg-card rounded-xl shadow-lg p-6 mb-6 border border-border">
        <div className="flex gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder={t.search}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-background"
            />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary hover:bg-secondary/80 text-foreground'
              }`}
            >
              {cat.name[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Materials Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMaterials.map((material) => (
          <div
            key={material.id}
            className="bg-card rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-border"
          >
            <img src={material.image} alt={material.name[lang]} className="w-full h-48 object-cover" />

            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold text-foreground">{material.name[lang]}</h3>
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                  {t.available}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Package className="w-4 h-4" />
                    {t.quantity}
                  </span>
                  <span className="font-medium">
                    {material.quantity} {t[material.unit]}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {t.location}
                  </span>
                  <span className="font-medium">{material.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{t.distance}</span>
                  <span className="font-medium">{material.distance} km</span>
                </div>
              </div>

              <div className="border-t border-border pt-4 mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-muted-foreground">{t.price}</span>
                  <span className="text-2xl font-bold text-primary">
                    {material.price} {t.dh}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">{t.suggestedPrice}</span>
                  <span className="text-primary font-medium">
                    {material.suggestedPrice} {t.dh}
                  </span>
                </div>
              </div>

              <div className="bg-atlas-blue/10 rounded-lg p-3 mb-4">
                <div className="flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-atlas-blue" />
                  <span className="text-sm text-atlas-blue font-medium">
                    {material.co2Saved} {t.ton} CO₂ {t.co2Saved}
                  </span>
                </div>
              </div>

              <Button onClick={() => setSelectedMaterial(material)} className="w-full">
                {t.viewDetails}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header onScrollToFooter={scrollToFooter} />

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* User Type Selection */}
        <div className="bg-card rounded-2xl shadow-xl p-8 mb-8 border border-border">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {lang === 'fr' ? 'Choisissez votre profil' : 'اختر ملفك الشخصي'}
            </h2>
            <p className="text-muted-foreground">
              {lang === 'fr'
                ? 'Sélectionnez le type de compte qui correspond à vos besoins'
                : 'حدد نوع الحساب الذي يناسب احتياجاتك'}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                type: 'buyer' as const,
                icon: Users,
                color: 'primary',
                desc:
                  lang === 'fr'
                    ? 'Recherchez et achetez des matières secondaires'
                    : 'ابحث واشتر المواد الثانوية',
              },
              {
                type: 'seller' as const,
                icon: Package,
                color: 'atlas-blue',
                desc:
                  lang === 'fr'
                    ? 'Vendez vos matières recyclables'
                    : 'بيع المواد القابلة لإعادة التدوير الخاصة بك',
              },
              {
                type: 'transporter' as const,
                icon: Truck,
                color: 'atlas-orange',
                desc:
                  lang === 'fr'
                    ? 'Rejoignez notre réseau logistique'
                    : 'انضم إلى شبكتنا اللوجستية',
              },
            ].map(({ type, icon: Icon, color, desc }) => (
              <button
                key={type}
                onClick={() => {
                  setUserType(type);
                  setShowSubmissionSuccess(false);
                }}
                className={`group relative p-6 rounded-xl border-2 transition-all duration-300 ${
                  userType === type
                    ? 'border-primary bg-primary/5 shadow-lg scale-105'
                    : 'border-border hover:border-primary/50 hover:shadow-md'
                }`}
              >
                <div className="flex flex-col items-center gap-3">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                      userType === type ? 'bg-primary/10' : 'bg-muted group-hover:bg-muted/80'
                    }`}
                  >
                    <Icon className={`w-8 h-8 ${userType === type ? 'text-primary' : 'text-muted-foreground'}`} />
                  </div>
                  <div className="text-center">
                    <span
                      className={`font-bold text-lg block mb-1 ${
                        userType === type ? 'text-primary' : 'text-foreground'
                      }`}
                    >
                      {t[type]}
                    </span>
                    <span className="text-xs text-muted-foreground">{desc}</span>
                  </div>
                  {userType === type && (
                    <div className="absolute top-3 right-3 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-primary-foreground" />
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {userType === 'buyer' && <BuyerInterface />}
        {userType === 'seller' && <SellerInterface />}
        {userType === 'transporter' && <TransporterInterface />}
      </div>

      <Footer ref={footerRef} />

      {selectedMaterial && <MaterialDetailModal />}
      {showCollectionModal && <CollectionModal />}
    </div>
  );
};

export default Index;
