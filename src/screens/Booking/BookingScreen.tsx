import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft, Calendar, Users, MapPin } from 'lucide-react-native';
import { BASE_URL } from '../api/travelApi';

export default function BookingScreen() {
  const navigation = useNavigation<any>();
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;
    fetch(`${BASE_URL}/bookings`)
      .then((res) => res.json())
      .then((data) => {
        if (mounted && Array.isArray(data)) {
          setBookings(data);
        }
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar hidden={true} />

      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <ArrowLeft size={20} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Bookings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {bookings.length > 0 ? (
          bookings.map((item) => (
            <View key={item.id} style={styles.bookingCard}>
              <View style={styles.rowBetween}>
                <View style={styles.rowGap}>
                  <MapPin size={16} color="#38A9D6" />
                  <Text style={styles.placeName}>{item.destinationName}</Text>
                </View>
                <Text style={styles.priceText}>${item.totalPrice}</Text>
              </View>

              <View style={styles.metaRow}>
                <View style={styles.rowGap}>
                  <Users size={14} color="#64748B" />
                  <Text style={styles.metaText}>
                    {item.adults} Adults, {item.children} Children
                  </Text>
                </View>
                <View style={styles.rowGap}>
                  <Calendar size={14} color="#64748B" />
                  <Text style={styles.metaText}>Confirmed</Text>
                </View>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No bookings yet</Text>
            <Text style={styles.emptySubtitle}>
              Choose a destination and select dates to create a booking.
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Date')}
        >
          <Text style={styles.primaryButtonText}>New Booking</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1E293B',
  },
  scrollContent: {
    padding: 20,
    gap: 14,
  },
  bookingCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowGap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  placeName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  priceText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#38A9D6',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: '#38A9D6',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 10,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});