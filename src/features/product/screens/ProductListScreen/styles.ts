import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    body: {
        paddingHorizontal: 10,
        rowGap: 10,
    },
    title: {
        textAlign: 'center',
    },
    flatList: {
        rowGap: 10,
    },
    columnWrapper: {
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        gap: 12,
    },
    searchContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    input: {
        backgroundColor: colors.palette.white,
        height: 45,
        borderRadius: 15,
        paddingHorizontal: 10,
        width: '90%',
    },
    button:{
        position: 'absolute',
        bottom: 20,
        backgroundColor: colors.palette.primary,
        height: 50,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        width: '90%',
        borderRadius: 15
    }
});