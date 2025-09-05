//pagege.json 파일은 만듬
yarn init -y

//패키지 설치
yarn add typescript ts-node

//타입스크립트 설정 만들기
yarn run tsc --init

//빌드 파일 만들기
yarn run tsc

//빌드 파일 실행
node ./dist/practice.js