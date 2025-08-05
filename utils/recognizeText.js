import TextRecognition from '@react-native-ml-kit/text-recognition';

export const recognizeText = async (uri, marketPlace) => {
  console.log(uri, marketPlace);
  try {
    if (!uri) {
      return {error: 'No image provided'};
    }

    const result = await TextRecognition.recognize(uri);
    if (!result?.text) {
      return {error: 'No text recognized in the image'};
    }

    let recognizedOrderId = null;

    console.log(marketPlace);

    console.log(result.text);

    switch (marketPlace) {
      case 'flipkart':
        const cleanedText = result.text.replace(/[^A-Za-z0-9]/g, '');

        const flipkartMatch = cleanedText.match(
          /^[O0oQCD]{1}[Dd0OopP]{1}(\d{18})$/i,
        );

        if (flipkartMatch) {
          recognizedOrderId = `OD${flipkartMatch[1]}`;
          break;
        }

        const anywhereMatch = cleanedText.match(/[O0oQCD][Dd0OopP](\d{18})/i);
        if (anywhereMatch) {
          recognizedOrderId = `OD${anywhereMatch[1]}`;
          if (recognizedOrderId.length === 20) break;
          recognizedOrderId = null;
        }
        break;
      case 'amazon':
        recognizedOrderId = result.text
          .replace(/\s*-\s*/g, '-')
          .match(/\d{3}-\d{7}-\d{7}/)?.[0];
        break;
      case 'meesho':
        recognizedOrderId = result.text.match(/\d{18}/)?.[0];
        break;
      case 'myntra':
        recognizedOrderId = result.text.match(/\d{10}/)?.[0];
        break;
      case 'snapdeal':
        recognizedOrderId = result.text.match(/\d{11}/)?.[0];
        break;
      case 'ajio':
        recognizedOrderId = result.text.match(/RT\d{9}/)?.[0];
        break;
      default:
        return {error: 'Unsupported marketplace'};
    }

    console.log('recognizedOrderId from recognizeText',recognizedOrderId);

    if (recognizedOrderId) {
      console.log('Recognized Order ID:', recognizedOrderId);
      return {recognizedOrderId};
    } else {
      return {error: 'OCR unsuccessful, input Order ID manually'};
    }
  } catch (error) {
    console.error('OCR Error:', error.message);
    return {error: 'OCR failed, please enter manually'};
  }
};
