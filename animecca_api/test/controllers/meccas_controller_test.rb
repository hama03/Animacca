require "test_helper"

class MeccasControllerTest < ActionDispatch::IntegrationTest
  test "returns all meccas" do
    get meccas_url, as: :json

    assert_response :success
    assert_equal 2, response.parsed_body.fetch("meccas").length
  end

  test "filters by anime title or mecca name" do
    get meccas_url, params: { q: "ゆるキャン" }, as: :json

    assert_response :success
    assert_equal [meccas(:lake).id], response.parsed_body.fetch("meccas").pluck("id")
  end

  test "creates a mecca" do
    assert_difference("Mecca.count") do
      post meccas_url,
           params: {
             mecca: {
               anime_title: "サマータイムレンダ",
               episode: 1,
               scene_minutes: 3,
               scene_seconds: 15,
               name: "友ヶ島",
               description: "作品の舞台を思わせる島です。",
               address: "和歌山県和歌山市加太",
               prefecture: "和歌山県",
               latitude: 34.2833333,
               longitude: 135.0000000
             }
           },
           as: :json
    end

    assert_response :created
    assert_equal "友ヶ島", response.parsed_body.dig("mecca", "name")
  end

  test "rejects invalid input" do
    post meccas_url, params: { mecca: { anime_title: "" } }, as: :json

    assert_response :unprocessable_entity
    assert response.parsed_body.fetch("errors").present?
  end

  test "updates and deletes a mecca" do
    mecca = meccas(:lake)

    patch mecca_url(mecca), params: { mecca: { description: "更新後の説明" } }, as: :json
    assert_response :success
    assert_equal "更新後の説明", mecca.reload.description

    assert_difference("Mecca.count", -1) do
      delete mecca_url(mecca), as: :json
    end
    assert_response :no_content
  end
end
