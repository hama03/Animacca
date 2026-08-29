require "test_helper"

class MeccaTest < ActiveSupport::TestCase
  test "fixture is valid" do
    assert meccas(:lake).valid?
  end

  test "requires the scene identity and location" do
    mecca = Mecca.new

    assert_not mecca.valid?
    assert mecca.errors[:anime_title].present?
    assert mecca.errors[:name].present?
    assert mecca.errors[:address].present?
  end

  test "seconds must be between zero and fifty nine" do
    mecca = meccas(:lake)
    mecca.scene_seconds = 60

    assert_not mecca.valid?
    assert mecca.errors[:scene_seconds].present?
  end

  test "formats the scene time" do
    assert_equal "08:42", meccas(:lake).scene_time
  end

  test "image URL must use HTTP or HTTPS" do
    mecca = meccas(:lake)
    mecca.image_url = "javascript:alert(1)"

    assert_not mecca.valid?
    assert mecca.errors[:image_url].present?
  end
end
