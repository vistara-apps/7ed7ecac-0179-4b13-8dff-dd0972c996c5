'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { AdCard } from './components/AdCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { NotificationBanner } from './components/NotificationBanner';
import { SocialLinkButton } from './components/SocialLinkButton';
import { Wand2, Zap, Target } from 'lucide-react';

interface AdVariation {
  adVariationId: string;
  generatedImageURL: string;
  generatedCopy: string;
  performanceScore: number;
  platform: string;
}

interface Notification {
  show: boolean;
  variant: 'success' | 'error' | 'info';
  message: string;
}

export default function HomePage() {
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string>('');
  const [productDescription, setProductDescription] = useState<string>('');
  const [selectedStyle, setSelectedStyle] = useState<string>('modern');
  const [adVariations, setAdVariations] = useState<AdVariation[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [postingStates, setPostingStates] = useState<Record<string, boolean>>({});
  const [notification, setNotification] = useState<Notification>({
    show: false,
    variant: 'info',
    message: ''
  });

  const showNotification = (variant: 'success' | 'error' | 'info', message: string) => {
    setNotification({ show: true, variant, message });
  };

  const closeNotification = () => {
    setNotification(prev => ({ ...prev, show: false }));
  };

  const handleGenerateAds = async () => {
    if (!uploadedImageUrl || !productDescription.trim()) {
      showNotification('error', 'Please upload an image and provide a product description');
      return;
    }

    setIsGenerating(true);
    setAdVariations([]);

    try {
      const response = await fetch('/api/generate-ads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          originalImageUrl: uploadedImageUrl,
          productDescription,
          style: selectedStyle,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate ads');
      }

      setAdVariations(data.variations);
      showNotification('success', `Generated ${data.variations.length} ad variations successfully!`);
    } catch (error) {
      console.error('Error generating ads:', error);
      showNotification('error', 'Failed to generate ads. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePostAd = async (variation: AdVariation) => {
    setPostingStates(prev => ({ ...prev, [variation.adVariationId]: true }));

    try {
      const response = await fetch('/api/post-to-farcaster', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          copy: variation.generatedCopy,
          imageUrl: variation.generatedImageURL,
          adVariationId: variation.adVariationId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to post ad');
      }

      showNotification('success', 'Ad posted to Farcaster successfully!');
    } catch (error) {
      console.error('Error posting ad:', error);
      showNotification('error', 'Failed to post ad. Please try again.');
    } finally {
      setPostingStates(prev => ({ ...prev, [variation.adVariationId]: false }));
    }
  };

  const styles = [
    { value: 'modern', label: 'Modern' },
    { value: 'minimalist', label: 'Minimalist' },
    { value: 'bold', label: 'Bold' },
    { value: 'elegant', label: 'Elegant' },
    { value: 'playful', label: 'Playful' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900/20 via-blue-900/10 to-indigo-900/20">
      <Header />
      
      <main className="max-w-screen-lg mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
            Generate AI-Powered Ad Creatives
          </h2>
          <p className="text-xl text-textSecondary max-w-2xl mx-auto leading-relaxed">
            Upload your product image and let our AI generate high-converting ad variations 
            with performance predictions in seconds.
          </p>
        </motion.div>

        {/* Upload Section */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div>
            <h3 className="text-lg font-semibold text-textPrimary mb-4 flex items-center">
              <Target className="w-5 h-5 mr-2 text-primary" />
              Product Image
            </h3>
            <ImageUploader
              onImageUpload={setUploadedImageUrl}
              onImageRemove={() => setUploadedImageUrl('')}
              uploadedImageUrl={uploadedImageUrl}
            />
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-textPrimary mb-4 flex items-center">
                <Wand2 className="w-5 h-5 mr-2 text-accent" />
                Product Description
              </h3>
              <textarea
                value={productDescription}
                onChange={(e) => setProductDescription(e.target.value)}
                placeholder="Describe your product (e.g., 'Premium wireless headphones with noise cancellation')"
                className="input-field w-full h-24 resize-none"
              />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-textPrimary mb-4">
                Creative Style
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {styles.map((style) => (
                  <button
                    key={style.value}
                    onClick={() => setSelectedStyle(style.value)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      selectedStyle === style.value
                        ? 'bg-primary text-white'
                        : 'bg-surface text-textSecondary hover:bg-surface/80'
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Generate Button */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button
            onClick={handleGenerateAds}
            disabled={!uploadedImageUrl || !productDescription.trim() || isGenerating}
            className="button-primary px-8 py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-3 mx-auto"
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Zap className="w-6 h-6" />
                <span>Generate Ad Variations</span>
              </>
            )}
          </button>
        </motion.div>

        {/* Loading Overlay */}
        {isGenerating && (
          <LoadingSpinner variant="overlay" message="Generating AI Creatives..." />
        )}

        {/* Results */}
        {adVariations.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-textPrimary">
                Generated Ad Variations ({adVariations.length})
              </h3>
              
              <div className="flex space-x-2">
                <SocialLinkButton
                  variant="farcaster"
                  onClick={() => {}}
                  isActive={true}
                />
                <SocialLinkButton
                  variant="tiktok"
                  onClick={() => {}}
                  disabled={true}
                />
                <SocialLinkButton
                  variant="instagram"
                  onClick={() => {}}
                  disabled={true}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {adVariations.map((variation) => (
                <AdCard
                  key={variation.adVariationId}
                  variation={variation}
                  onPost={() => handlePostAd(variation)}
                  isPosting={postingStates[variation.adVariationId] || false}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {!isGenerating && adVariations.length === 0 && uploadedImageUrl && productDescription && (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wand2 className="w-12 h-12 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-textPrimary mb-2">
              Ready to Generate
            </h3>
            <p className="text-textSecondary">
              Click the generate button to create AI-powered ad variations
            </p>
          </motion.div>
        )}
      </main>

      {/* Notification */}
      <NotificationBanner
        variant={notification.variant}
        message={notification.message}
        show={notification.show}
        onClose={closeNotification}
      />
    </div>
  );
}
