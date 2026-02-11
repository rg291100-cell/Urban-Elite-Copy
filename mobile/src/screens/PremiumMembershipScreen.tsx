import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Check, Crown, Star, Shield, Zap, ArrowLeft } from 'lucide-react-native';
import { Theme } from '../theme';

const PremiumMembershipScreen = () => {
    const navigation = useNavigation();

    const BENEFITS = [
        {
            icon: Zap,
            title: 'Priority Booking',
            description: 'Get faster access to top-rated professionals.'
        },
        {
            icon: Shield,
            title: 'Extended Warranty',
            description: 'Enjoy 30-day warranty on all services.'
        },
        {
            icon: Star,
            title: 'Exclusive Discounts',
            description: 'Save up to 20% on every service booking.'
        },
        {
            icon: Crown,
            title: 'No Convenience Fee',
            description: 'Zero convenience fees on all orders.'
        }
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <ArrowLeft size={24} color="#D4AF37" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Premium Membership</Text>
                </View>

                {/* Hero Section */}
                <View style={styles.heroSection}>
                    <View style={styles.crownContainer}>
                        <Crown size={60} color="#D4AF37" fill="#D4AF37" />
                    </View>
                    <Text style={styles.heroTitle}>Urban <Text style={styles.heroTitleAccent}>Elite</Text></Text>
                    <Text style={styles.heroSubtitle}>Experience Luxury & Priority</Text>
                </View>

                {/* Pricing Card */}
                <View style={styles.pricingCard}>
                    <Text style={styles.priceLabel}>Starting at just</Text>
                    <View style={styles.priceRow}>
                        <Text style={styles.currency}>₹</Text>
                        <Text style={styles.price}>299</Text>
                        <Text style={styles.period}>/ month</Text>
                    </View>
                    <Text style={styles.cancelText}>Cancel anytime. No hidden fees.</Text>
                </View>

                {/* Benefits List */}
                <View style={styles.benefitsContainer}>
                    <Text style={styles.sectionTitle}>Member Benefits</Text>
                    {BENEFITS.map((item, index) => (
                        <View key={index} style={styles.benefitItem}>
                            <View style={styles.benefitIconBox}>
                                <item.icon size={24} color="#D4AF37" />
                            </View>
                            <View style={styles.benefitTextContainer}>
                                <Text style={styles.benefitTitle}>{item.title}</Text>
                                <Text style={styles.benefitDesc}>{item.description}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Join Button */}
                <View style={styles.footer}>
                    <TouchableOpacity
                        style={styles.joinButton}
                        onPress={() => {
                            Alert.alert("Success", "Welcome to Urban Elite Premium!");
                            navigation.goBack();
                        }}
                    >
                        <Text style={styles.joinButtonText}>Join Urban Elite Premium</Text>
                    </TouchableOpacity>
                    <Text style={styles.termsText}>By joining, you agree to our Terms & Conditions.</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A', // Navy Background
    },
    scrollContent: {
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    backButton: {
        marginRight: 15,
        padding: 5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    heroSection: {
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 30,
    },
    crownContainer: {
        marginBottom: 15,
        shadowColor: '#D4AF37',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 10,
    },
    heroTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#FFFFFF',
        letterSpacing: -1,
    },
    heroTitleAccent: {
        color: '#D4AF37', // Gold
        fontStyle: 'italic',
    },
    heroSubtitle: {
        fontSize: 16,
        color: '#94A3B8',
        marginTop: 5,
        letterSpacing: 0.5,
    },
    pricingCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        marginHorizontal: 20,
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(212, 175, 55, 0.3)',
        marginBottom: 30,
    },
    priceLabel: {
        color: '#94A3B8',
        fontSize: 14,
        fontWeight: '500',
        marginBottom: 5,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    currency: {
        fontSize: 24,
        color: '#D4AF37',
        fontWeight: 'bold',
        marginRight: 2,
    },
    price: {
        fontSize: 48,
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    period: {
        fontSize: 16,
        color: '#94A3B8',
        marginLeft: 5,
    },
    cancelText: {
        fontSize: 12,
        color: '#64748B',
        marginTop: 10,
    },
    benefitsContainer: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 25,
        minHeight: 400,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#0F172A',
        marginBottom: 20,
    },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        backgroundColor: '#F8FAFC',
        padding: 15,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    benefitIconBox: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: '#FFFBEB', // Light yellow/gold bg
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    benefitTextContainer: {
        flex: 1,
    },
    benefitTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0F172A',
        marginBottom: 2,
    },
    benefitDesc: {
        fontSize: 13,
        color: '#64748B',
        lineHeight: 18,
    },
    footer: {
        marginTop: 10,
        alignItems: 'center',
    },
    joinButton: {
        backgroundColor: '#0F172A',
        width: '100%',
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: 'center',
        marginBottom: 15,
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    joinButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    termsText: {
        fontSize: 12,
        color: '#94A3B8',
        textAlign: 'center',
    }
});

export default PremiumMembershipScreen;
