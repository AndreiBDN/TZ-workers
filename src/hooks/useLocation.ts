import Geolocation from '@react-native-community/geolocation';
import { ICoordinates } from 'app/models/common/coordinates';
import { useEffect, useState } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';

const useLocation = () => {
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [locationStatus, setLocationStatus] = useState('');
  const [coords, setCoords] = useState<ICoordinates | null>(null);

  useEffect(() => {
    const requestLocationPermission = async () => {
      if (Platform.OS === 'ios') {
        getOneTimeLocation();
      } else {
        try {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            {
              title: 'Требуется доступ к местоположению',
              message:
                'Приложению требуется доступ к местоположению для работы',
              buttonNeutral: 'Позже',
              buttonNegative: 'Отмена',
              buttonPositive: 'OK',
            },
          );
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            getOneTimeLocation();
          } else {
            setLocationStatus('Permission Denied');
          }
        } catch (err) {
          console.warn(err);
        }
      }
    };
    requestLocationPermission();
  }, []);

  const getOneTimeLocation = () => {
    setLocationStatus('Getting Location ...');
    setIsGettingLocation(true);
    Geolocation.getCurrentPosition(
      //Will give you the current location
      position => {
        setLocationStatus('You are Here');
        setIsGettingLocation(false);

        //getting the Longitude from the location json
        const currentLongitude = JSON.stringify(position.coords.longitude);

        //getting the Latitude from the location json
        const currentLatitude = JSON.stringify(position.coords.latitude);

        setCoords({
          longitude: parseFloat(currentLongitude),
          latitude: parseFloat(currentLatitude),
        });
      },
      error => {
        setLocationStatus(error.message);
        setIsGettingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 30000,
        maximumAge: 1000,
      },
    );
  };

  return { isGettingLocation, locationStatus, coords };
};

export default useLocation;
