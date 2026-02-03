import React, { useRef, useState, useEffect } from 'react';
import {
  ScrollView,
  TouchableOpacity,
  Dimensions,
  View,
  StyleSheet,
  Image,
  Text,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';
import { fonts } from '../../theme/fonts';

const { width } = Dimensions.get('window');

interface ProductImagesSliderProps {
  sliderImages: string[];
}

const ProductImagesSlider: React.FC<ProductImagesSliderProps> = ({
  sliderImages,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const scrollViewRef = useRef<ScrollView | null>(null);
  const thumbnailScrollRef = useRef<ScrollView | null>(null);

  // Auto-scroll thumbnails when main image changes
  useEffect(() => {
    // Scroll main image
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        x: width * currentImageIndex,
        animated: true,
      });
    }

    // Scroll thumbnails to keep active one in view
    if (thumbnailScrollRef.current) {
      const thumbnailWidth = 80 + 8; // width + gap
      const scrollPosition = Math.max(
        0,
        currentImageIndex * thumbnailWidth -
          width / 2 +
          thumbnailWidth / 2
      );

      thumbnailScrollRef.current.scrollTo({
        x: scrollPosition,
        animated: true,
      });
    }
  }, [currentImageIndex]);

  const handleScroll = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / width);
    setCurrentImageIndex(index);
  };

  return (
    <>
      {/* Main Image Slider */}
      <View style={styles.imageContainer}>
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          onMomentumScrollEnd={handleScroll}
        >
          {sliderImages.map((uri: string, index: number) => (
            <Image
              key={index}
              source={{ uri }}
              style={[styles.mainImage, { width }]}
              resizeMode="cover"
            />
          ))}
        </ScrollView>

        {/* Verified Seller Badge */}
        <View style={styles.verifiedBadge}>
          <Text style={styles.verifiedText}>Verified Seller</Text>
        </View>

        {/* Pagination Dots */}
        <View style={styles.pagination}>
          {sliderImages.map((_, index: number) => (
            <TouchableOpacity
              key={index}
              onPress={() => {
                setCurrentImageIndex(index);
                scrollViewRef.current?.scrollTo({
                  x: width * index,
                  animated: true,
                });
              }}
            >
              <View
                style={[
                  styles.dot,
                  index === currentImageIndex
                    ? styles.activeDot
                    : styles.inactiveDot,
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Thumbnail Slider */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.thumbnailsContainer}
        ref={thumbnailScrollRef}
      >
        {sliderImages.map((uri: string, index: number) => (
          <TouchableOpacity
            key={index}
            onPress={() => {
              setCurrentImageIndex(index);
              scrollViewRef.current?.scrollTo({
                x: width * index,
                animated: true,
              });
            }}
          >
            <Image
              source={{ uri }}
              style={[
                styles.thumbnail,
                index === currentImageIndex && styles.activeThumbnail,
              ]}
              resizeMode="cover"
            />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    height: 300,
    position: 'relative',
  },
  mainImage: {
    height: '100%',
  },
  verifiedBadge: {
    position: 'absolute',
    left: 0,
    top: 30,
    backgroundColor: '#000',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderTopRightRadius: 35,
    borderBottomRightRadius: 35,
    shadowColor: '#fff',
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.9,
    shadowRadius: 8,
    elevation: 10,
    zIndex: 2,
  },
  verifiedText: {
    color: '#fff',
    fontFamily: fonts.PMe,
    fontSize: 12,
  },
  pagination: {
    position: 'absolute',
    bottom: 16,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 8,
    zIndex: 2,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  activeDot: {
    backgroundColor: '#000',
    // width: 24,
  },
  inactiveDot: {
    backgroundColor: '#D9D9D9',
  },
  thumbnailsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  thumbnail: {
    width: 80,
    height: 60,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activeThumbnail: {
    borderColor: '#000',
    borderWidth: 3,
  },
});

export default ProductImagesSlider;
