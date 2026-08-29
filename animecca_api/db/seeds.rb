Mecca.find_or_create_by!(anime_title: "ゆるキャン△", name: "本栖湖 浩庵キャンプ場") do |mecca|
  mecca.episode = 1
  mecca.scene_minutes = 8
  mecca.scene_seconds = 42
  mecca.description = "湖越しに富士山を望める、作品を象徴する場所です。現地のルールを守って訪問しましょう。"
  mecca.address = "山梨県南巨摩郡身延町中ノ倉2926"
  mecca.prefecture = "山梨県"
  mecca.latitude = 35.4599160
  mecca.longitude = 138.5744180
end

Mecca.find_or_create_by!(anime_title: "あの日見た花の名前を僕達はまだ知らない。", name: "旧秩父橋") do |mecca|
  mecca.episode = 1
  mecca.scene_minutes = 19
  mecca.scene_seconds = 10
  mecca.description = "秩父を舞台にした作品で繰り返し登場する橋です。歩行者の妨げにならないように見学しましょう。"
  mecca.address = "埼玉県秩父市阿保町"
  mecca.prefecture = "埼玉県"
  mecca.latitude = 36.0141930
  mecca.longitude = 139.0978390
end

Mecca.find_or_create_by!(anime_title: "君の名は。", name: "須賀神社 男坂") do |mecca|
  mecca.episode = 1
  mecca.scene_minutes = 101
  mecca.scene_seconds = 25
  mecca.description = "物語の終盤を思わせる階段です。住宅地に近いため、静かに訪問しましょう。"
  mecca.address = "東京都新宿区須賀町5"
  mecca.prefecture = "東京都"
  mecca.latitude = 35.6850470
  mecca.longitude = 139.7200330
end
