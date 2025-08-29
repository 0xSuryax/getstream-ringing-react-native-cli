import React, {useEffect} from 'react';
import {StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  RingingCallContent,
  StreamCall,
  useCalls,
} from '@stream-io/video-react-native-sdk';
import {ScreenNames} from '../constants/ScreenNames';

const Ringing = ({navigation}: any) => {
  const calls = useCalls().filter(c => c.ringing);
  const call = calls[0];

  useEffect(() => {
    if (!call) {
      // redirect to the main app, when the call is removed from the client's call list
      navigation.navigate(ScreenNames.MAIN as never);
    }
  }, [call]);

  if (!call) {
    return null;
  }

  return (
    <StreamCall call={call}>
      <SafeAreaView style={styles.container}>
        <RingingCallContent />
      </SafeAreaView>
    </StreamCall>
  );
};

export default Ringing;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
