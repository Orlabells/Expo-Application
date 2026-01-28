import { StyleSheet } from "react-native";

const HomeStyle = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        resizeMode: 'cover',
    },
    Homecontainer: {
        backgroundColor: 'rgba(18, 38, 58, 0.85)', 
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 10,
        padding: 20,
        alignSelf: 'center',
        width: 350,
        maxWidth: 550,
    },
    Hometitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#F4EDEA',
    },
    HomebuttonContainer: {
        alignItems: 'center',
    },
    homebutton: {
        backgroundColor: '#1899D6',
        borderRadius: 16,
        borderWidth: 0,
        paddingHorizontal: 16,
        paddingVertical: 13,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: 0.8,
        textTransform: 'uppercase',
    },
    logoutButton: {
        marginLeft: 200,
        marginTop: 7,
        backgroundColor: 'red',
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 30,
        marginBottom: 10,
    },
    backgroundImage: {
        height: '100%',
        width: '100%',
    },
});

export default HomeStyle;
