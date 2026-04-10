import React, { useEffect } from 'react';
import { 
  StyleSheet, Text, View, ImageBackground, Image, 
  TouchableOpacity, TextInput, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

const COLORS = {
  primary: '#53B175',
  dark: '#181725',
  gray: '#7C7C7C',
  border: '#E2E2E2',
  bg: '#FFFFFF'
};

// ==========================================
// 1. SPLASH SCREEN
// ==========================================
function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => navigation.replace('Onboarding'), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.splashContainer}>
      <View style={styles.logoRow}>
        <FontAwesome5 name="carrot" size={45} color="#FFF" />
        <View style={{ marginLeft: 15 }}>
          <Text style={styles.splashNectar}>nectar</Text>
          <Text style={styles.splashSub}>online groceriet</Text>
        </View>
      </View>
      <StatusBar style="light" />
    </View>
  );
}

// ==========================================
// 2. ONBOARDING SCREEN
// ==========================================
function OnboardingScreen({ navigation }) {
  const bgImage = 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop';
  return (
    <ImageBackground source={{ uri: bgImage }} style={styles.onboardBg}>
      <View style={styles.onboardOverlay}>
        <FontAwesome5 name="carrot" size={40} color="#FFF" style={{ marginBottom: 20 }} />
        <Text style={styles.onboardTitle}>Welcome{'\n'}to our store</Text>
        <Text style={styles.onboardSub}>Get your groceries in as fast as one hour</Text>
        <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.replace('Welcome')}>
          <Text style={styles.primaryBtnText}>Get Started</Text>
        </TouchableOpacity>
      </View>
      <StatusBar style="light" />
    </ImageBackground>
  );
}

// ==========================================
// 3. WELCOME SCREEN (Sign in)
// ==========================================
function WelcomeScreen({ navigation }) {
  const topImage = 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?q=80&w=600&auto=format&fit=crop';
  return (
    <View style={styles.container}>
      <Image source={{ uri: topImage }} style={styles.welcomeImage} />
      <View style={styles.welcomeContent}>
        <Text style={styles.welcomeTitle}>Get your groceries{'\n'}with nectar</Text>
        
        <TouchableOpacity style={styles.phoneInputFake} onPress={() => navigation.navigate('Number')}>
          <Image source={{ uri: 'https://flagcdn.com/w40/bd.png' }} style={styles.flagIcon} />
          <Text style={styles.phoneCode}>+880</Text>
        </TouchableOpacity>

        <Text style={styles.socialText}>Or connect with social media</Text>

        <TouchableOpacity style={styles.googleBtn}>
          <Ionicons name="logo-google" size={20} color="#FFF" />
          <Text style={styles.socialBtnText}>Continue with Google</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.fbBtn}>
          <Ionicons name="logo-facebook" size={20} color="#FFF" />
          <Text style={styles.socialBtnText}>Continue with Facebook</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ==========================================
// 4. NUMBER SCREEN (Fix tự động nổi nút lên)
// ==========================================
function NumberScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1 }}
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1 }} 
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={28} color={COLORS.dark} />
          </TouchableOpacity>
          
          <View style={[styles.pageContent, { flex: 1 }]}>
            <Text style={styles.pageTitle}>Enter your mobile number</Text>
            <Text style={styles.inputLabel}>Mobile Number</Text>
            <View style={styles.phoneInputRow}>
              <Image source={{ uri: 'https://flagcdn.com/w40/bd.png' }} style={styles.flagIcon} />
              <Text style={styles.phoneCode}>+880</Text>
              <TextInput style={styles.numInput} placeholder="123 456 7890" keyboardType="phone-pad" autoFocus />
            </View>
          </View>

          <View style={{ alignItems: 'flex-end', paddingHorizontal: 25, paddingBottom: 30, paddingTop: 10 }}>
            <TouchableOpacity style={styles.fabInline} onPress={() => navigation.navigate('Verification')}>
              <Ionicons name="chevron-forward" size={28} color="#FFF" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ==========================================
// 5. VERIFICATION SCREEN (Fix tự động nổi nút lên)
// ==========================================
function VerificationScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1 }}
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1 }} 
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={28} color={COLORS.dark} />
          </TouchableOpacity>
          
          <View style={[styles.pageContent, { flex: 1 }]}>
            <Text style={styles.pageTitle}>Enter your 4-digit code</Text>
            <Text style={styles.inputLabel}>Code</Text>
            <TextInput style={styles.codeInput} placeholder="- - - -" keyboardType="number-pad" maxLength={4} autoFocus />
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 25, paddingBottom: 30, paddingTop: 10 }}>
            <TouchableOpacity><Text style={styles.resendText}>Resend Code</Text></TouchableOpacity>
            <TouchableOpacity style={styles.fabInline} onPress={() => navigation.navigate('Location')}>
              <Ionicons name="chevron-forward" size={28} color="#FFF" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ==========================================
// 6. SELECT LOCATION SCREEN
// ==========================================
function LocationScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={28} color={COLORS.dark} />
      </TouchableOpacity>
      <ScrollView contentContainerStyle={styles.pageContent}>
        <View style={styles.mapIllustration}>
          <FontAwesome5 name="map-marker-alt" size={60} color={COLORS.primary} />
        </View>
        <Text style={[styles.pageTitle, { textAlign: 'center' }]}>Select Your Location</Text>
        <Text style={styles.pageSubCenter}>Switch on your location to stay in tune with{'\n'}what's happening in your area</Text>

        <Text style={[styles.inputLabel, { marginTop: 40 }]}>Your Zone</Text>
        <View style={styles.dropdown}>
          <Text style={styles.dropdownText}>Banasree</Text>
          <MaterialIcons name="keyboard-arrow-down" size={24} color={COLORS.gray} />
        </View>

        <Text style={[styles.inputLabel, { marginTop: 20 }]}>Your Area</Text>
        <View style={styles.dropdown}>
          <Text style={styles.dropdownTextPlaceholder}>Types of your area</Text>
          <MaterialIcons name="keyboard-arrow-down" size={24} color={COLORS.gray} />
        </View>

        <TouchableOpacity style={[styles.primaryBtn, { marginTop: 40 }]} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.primaryBtnText}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// ==========================================
// 7. LOG IN SCREEN
// ==========================================
function LoginScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={styles.authContent}>
          <FontAwesome5 name="carrot" size={50} color={COLORS.primary} style={styles.authIcon} />
          <Text style={styles.authTitle}>Loging</Text>
          <Text style={styles.authSub}>Enter your emails and password</Text>

          <Text style={styles.inputLabel}>Email</Text>
          <TextInput style={styles.inputField} placeholder="imshuvo97@gmail.com" keyboardType="email-address" />

          <Text style={[styles.inputLabel, { marginTop: 30 }]}>Password</Text>
          <View style={styles.passwordRow}>
            <TextInput style={styles.inputFieldPass} placeholder="••••••••" secureTextEntry />
            <Ionicons name="eye-off-outline" size={20} color={COLORS.gray} />
          </View>

          <TouchableOpacity style={{ alignItems: 'flex-end', marginTop: 15 }}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.primaryBtn, { marginTop: 30 }]}>
            <Text style={styles.primaryBtnText}>Log In</Text>
          </TouchableOpacity>

          <View style={styles.authFooter}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.footerLink}>Signup</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ==========================================
// 8. SIGN UP SCREEN
// ==========================================
function SignUpScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <View style={styles.authContent}>
          <FontAwesome5 name="carrot" size={50} color={COLORS.primary} style={styles.authIcon} />
          <Text style={styles.authTitle}>Sign Up</Text>
          <Text style={styles.authSub}>Enter your credentials to continue</Text>

          <Text style={styles.inputLabel}>Username</Text>
          <TextInput style={styles.inputField} placeholder="Afsar Hossen Shuvo" />

          <Text style={[styles.inputLabel, { marginTop: 30 }]}>Email</Text>
          <TextInput style={styles.inputField} placeholder="imshuvo97@gmail.com" keyboardType="email-address" />

          <Text style={[styles.inputLabel, { marginTop: 30 }]}>Password</Text>
          <View style={styles.passwordRow}>
            <TextInput style={styles.inputFieldPass} placeholder="••••••••" secureTextEntry />
            <Ionicons name="eye-off-outline" size={20} color={COLORS.gray} />
          </View>

          <Text style={styles.policyText}>
            By continuing you agree to our <Text style={{ color: COLORS.primary }}>Terms of Service</Text> and <Text style={{ color: COLORS.primary }}>Privacy Policy.</Text>
          </Text>

          <TouchableOpacity style={[styles.primaryBtn, { marginTop: 30 }]}>
            <Text style={styles.primaryBtnText}>Sign Up</Text>
          </TouchableOpacity>

          <View style={styles.authFooter}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.footerLink}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ==========================================
// NAVIGATION CONFIG
// ==========================================
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORS.bg } }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Number" component={NumberScreen} />
        <Stack.Screen name="Verification" component={VerificationScreen} />
        <Stack.Screen name="Location" component={LocationScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
      </Stack.Navigator>
      <StatusBar style="dark" />
    </NavigationContainer>
  );
}

// ==========================================
// STYLES
// ==========================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  backBtn: { marginTop: Platform.OS === 'android' ? 40 : 10, marginLeft: 20 },
  pageContent: { paddingHorizontal: 25, paddingTop: 30 },
  pageTitle: { fontSize: 26, fontWeight: 'bold', color: COLORS.dark, marginBottom: 30 },
  pageSubCenter: { fontSize: 16, color: COLORS.gray, textAlign: 'center', marginTop: 15, lineHeight: 22 },
  
  splashContainer: { flex: 1, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  splashNectar: { fontSize: 45, fontWeight: 'bold', color: '#FFF', letterSpacing: 2, lineHeight: 50 },
  splashSub: { fontSize: 14, color: '#FFF', letterSpacing: 3 },

  onboardBg: { flex: 1, width: '100%', height: '100%' },
  onboardOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 60, paddingHorizontal: 30 },
  onboardTitle: { fontSize: 40, fontWeight: 'bold', color: '#FFF', textAlign: 'center', marginBottom: 15 },
  onboardSub: { fontSize: 16, color: 'rgba(255,255,255,0.8)', textAlign: 'center', marginBottom: 40 },
  
  primaryBtn: { backgroundColor: COLORS.primary, width: '100%', paddingVertical: 20, borderRadius: 15, alignItems: 'center' },
  primaryBtnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },

  welcomeImage: { width: '100%', height: '40%' },
  welcomeContent: { flex: 1, padding: 25 },
  welcomeTitle: { fontSize: 26, fontWeight: 'bold', color: COLORS.dark, marginBottom: 25 },
  phoneInputFake: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: COLORS.border, paddingBottom: 15, marginBottom: 35 },
  flagIcon: { width: 30, height: 20, borderRadius: 3 },
  phoneCode: { fontSize: 18, color: COLORS.dark, marginLeft: 10, marginRight: 15 },
  socialText: { textAlign: 'center', color: COLORS.gray, marginBottom: 25 },
  googleBtn: { backgroundColor: '#5383EC', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, borderRadius: 15, marginBottom: 15 },
  fbBtn: { backgroundColor: '#4A66AC', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 18, borderRadius: 15 },
  socialBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginLeft: 20 },

  phoneInputRow: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: COLORS.border, paddingBottom: 10 },
  numInput: { flex: 1, fontSize: 18, color: COLORS.dark },
  
  codeInput: { borderBottomWidth: 1, borderBottomColor: COLORS.border, fontSize: 24, letterSpacing: 5, color: COLORS.dark, paddingBottom: 10 },
  resendText: { color: COLORS.primary, fontSize: 16, fontWeight: 'bold' },
  fabInline: { width: 65, height: 65, borderRadius: 35, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, elevation: 5 },

  mapIllustration: { width: '100%', height: 150, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  dropdown: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: COLORS.border, paddingVertical: 10 },
  dropdownText: { fontSize: 18, color: COLORS.dark, fontWeight: '500' },
  dropdownTextPlaceholder: { fontSize: 18, color: COLORS.border },

  authContent: { flex: 1, paddingHorizontal: 25, paddingTop: Platform.OS === 'android' ? 40 : 20, justifyContent: 'center' },
  authIcon: { alignSelf: 'center', marginBottom: 40 },
  authTitle: { fontSize: 26, fontWeight: 'bold', color: COLORS.dark, marginBottom: 10 },
  authSub: { fontSize: 16, color: COLORS.gray, marginBottom: 40 },
  inputLabel: { fontSize: 16, color: COLORS.gray, fontWeight: '600', marginBottom: 10 },
  inputField: { borderBottomWidth: 1, borderBottomColor: COLORS.border, fontSize: 18, color: COLORS.dark, paddingVertical: 10 },
  passwordRow: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: COLORS.border },
  inputFieldPass: { flex: 1, fontSize: 18, color: COLORS.dark, paddingVertical: 10 },
  forgotText: { fontSize: 14, color: COLORS.dark, fontWeight: '500' },
  policyText: { fontSize: 14, color: COLORS.gray, marginTop: 20, lineHeight: 22 },
  authFooter: { flexDirection: 'row', justifyContent: 'center', marginTop: 25 },
  footerText: { fontSize: 14, color: COLORS.dark, fontWeight: '600' },
  footerLink: { fontSize: 14, color: COLORS.primary, fontWeight: 'bold' }
});