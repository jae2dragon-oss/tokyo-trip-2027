1. 기존 사이트 공유·백업 탭에서 JSON 백업을 받으세요.
2. config.js의 googleMapsKey에 기존 Google Maps 브라우저 키를 입력하세요. firebaseConfig에는 Firebase 웹 앱 Config 값을 입력하세요. 기존 config.js를 사용했다면 해당 값을 유지하세요.
3. GitHub Pages 저장소에 index.html, maps.js, cloud.js, config.js를 업로드하세요. 동일 주소라면 기존 로컬 데이터 키를 유지합니다.
4. 공동 편집: Firebase Google 로그인 활성화 및 허용 도메인 확인. firestore.rules의 두 이메일을 실제 주소로 바꿔 Firestore Rules에 게시하세요. 사진 포함 전체 공유 데이터 850KB 제한, 동시 저장은 마지막 저장 우선입니다.
5. 지도 탭 또는 일정의 지도에서 장소 추가 버튼으로 검색/지도 POI 클릭 후 날짜와 시간을 지정하세요. 주변 맛집은 지도 중심 주변 검색입니다. 거리·시간은 일정의 계산 버튼을 눌러 조회합니다. 여행 날짜의 대중교통 시간표를 보장하지 않습니다.
6. Maps 키는 GitHub Pages 도메인과 Maps JavaScript API, Places API (New), Routes API, Geocoding API로 제한하세요. 사용하지 않는 키는 삭제하고 결제 상태를 확인하세요. 지도 API는 과금될 수 있습니다. Firebase Spark와 별도입니다.
7. 실제 API 키와 계정이 없어 실서비스 연결은 테스트하지 못했습니다. Google Maps 개인 저장 목록은 공유 링크 방식입니다.
