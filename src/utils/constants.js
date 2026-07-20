const GOOGLE_API_KEY = 'AIzaSyAfJmnCvdwCD2tf_hKJ1qPQPusbX1yys5s'

export const YOUTUBE_VIDEOS_API =
  'https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=25&regionCode=IN&key=' +
  GOOGLE_API_KEY

export const YOUTUBE_SUGGESTIONS_API =
  'https://corsproxy.io/?url=http://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q='

export const LIVE_CHAT_COUNT = 200
