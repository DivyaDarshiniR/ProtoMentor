const express = require('express');
const router = express.Router();
const axios = require('axios');

// Feature 4: Component Sourcing with Google Maps/Places API
router.post('/find-vendors', async (req, res) => {
  try {
    const { components, location } = req.body;

    if (!components || !Array.isArray(components)) {
      return res.status(400).json({
        error: 'Missing or invalid components array'
      });
    }

    // If Google Maps API key is available, use real API
    if (process.env.GOOGLE_MAPS_API_KEY) {
      try {
        const searchQuery = `electronics store ${components.join(' ')} ${location || ''}`;
        
        // Use Places API Text Search
        const placesResponse = await axios.get(
          'https://maps.googleapis.com/maps/api/place/textsearch/json',
          {
            params: {
              query: searchQuery,
              key: process.env.GOOGLE_MAPS_API_KEY,
              type: 'electronics_store'
            }
          }
        );

        const vendors = placesResponse.data.results.map(place => ({
          name: place.name,
          address: place.formatted_address,
          rating: place.rating,
          location: place.geometry.location,
          placeId: place.place_id
        }));

        res.json({
          success: true,
          vendors,
          source: 'Google Places API'
        });
        return;
      } catch (apiError) {
        console.error('Google Places API error:', apiError.message);
        // Fall through to mock data
      }
    }

    // Mock data for demonstration (when API key not available)
    const mockVendors = [
      {
        name: 'Electronics Hub - Main Street',
        address: '123 Main Street, City',
        rating: 4.5,
        componentsAvailable: components.slice(0, Math.ceil(components.length / 2)),
        estimatedDistance: '2.5 km',
        phone: '+91-XXXXX-XXXXX'
      },
      {
        name: 'Component World',
        address: '456 Tech Avenue, City',
        rating: 4.2,
        componentsAvailable: components.slice(Math.ceil(components.length / 2)),
        estimatedDistance: '5.1 km',
        phone: '+91-XXXXX-XXXXX'
      },
      {
        name: 'Online: Amazon Electronics',
        address: 'Online Store',
        rating: 4.7,
        componentsAvailable: components,
        estimatedDistance: 'Delivery: 2-3 days',
        phone: 'Online'
      },
      {
        name: 'Online: Flipkart Electronics',
        address: 'Online Store',
        rating: 4.6,
        componentsAvailable: components,
        estimatedDistance: 'Delivery: 1-2 days',
        phone: 'Online'
      }
    ];

    res.json({
      success: true,
      vendors: mockVendors,
      source: 'Mock Data (Configure GOOGLE_MAPS_API_KEY for real data)',
      note: 'This demonstrates Google Maps/Places API integration. Add your API key to enable real vendor search.'
    });
  } catch (error) {
    console.error('Vendor sourcing error:', error);
    res.status(500).json({
      error: 'Failed to find vendors',
      message: error.message
    });
  }
});

module.exports = router;




