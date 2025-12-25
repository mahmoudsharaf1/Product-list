import { StyleSheet, Dimensions } from 'react-native';
import { colors } from '../../../../theme/colors';

const { width } = Dimensions.get('window');
export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.palette.white,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    borderWidth: 1,
    borderColor: colors.palette.white,
  },
  selectedCard: {
    borderWidth: 1,
    borderColor: colors.palette.primary,
  },
  landscapeCard: {
    flex: 1,
    maxWidth: '48%',
    marginHorizontal: 4,
  },
  checkbox: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 1,
  },

  image: {
    width: width,
    height: 200,
    resizeMode: 'cover',
  },
  content: {
    padding: 10,
    gap: 4
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tags: {
    flex: 1,
    marginLeft: 8,
  },

});