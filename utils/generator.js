import otpGenerator from 'otp-generator'

export const generateOtp = () => {
    return otpGenerator.generate(6, { uppercase: false, specialChars: false })
}



console.log(generateOtp());

git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/magarmamata563-spec/loginsignup.git
git push -u origin main