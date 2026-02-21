function solve() {
    const text = document.querySelector('#text');
    const namingConvention = document.querySelector('#naming-convention');
    const resultField = document.querySelector('#result');

    if (namingConvention.value !== 'Camel Case' && namingConvention.value !== 'Pascal Case') {
      resultField.textContent = 'Error!'
    } else {
      const resultArr = text.value.toLowerCase().split(' ');
      
      for (let i = 1; i < resultArr.length; i++) {
        resultArr[i] = resultArr[i].charAt(0).toUpperCase() + resultArr[i].slice(1);
      }

      // resultArr[1] = resultArr[1].charAt(0).toUpperCase() + resultArr[1].slice(1);

      if (namingConvention.value === 'Pascal Case') {
        resultArr[0] = resultArr[0].charAt(0).toUpperCase() + resultArr[0].slice(1);
      }

      resultField.textContent = resultArr.join('');
    }
}