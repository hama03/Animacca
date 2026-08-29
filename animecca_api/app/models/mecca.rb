require "uri"

class Mecca < ApplicationRecord
  validates :anime_title, :name, :description, :address, :prefecture, presence: true
  validates :episode, numericality: { only_integer: true, greater_than_or_equal_to: 1 }
  validates :scene_minutes, numericality: { only_integer: true, greater_than_or_equal_to: 0 }
  validates :scene_seconds,
            numericality: { only_integer: true, greater_than_or_equal_to: 0, less_than_or_equal_to: 59 }
  validates :latitude,
            numericality: { greater_than_or_equal_to: -90, less_than_or_equal_to: 90 }
  validates :longitude,
            numericality: { greater_than_or_equal_to: -180, less_than_or_equal_to: 180 }
  validate :image_url_must_be_http

  scope :newest_first, -> { order(created_at: :desc) }
  scope :in_prefecture, ->(prefecture) { where(prefecture:) }
  scope :matching, lambda { |query|
    escaped_query = sanitize_sql_like(query.to_s.downcase)
    where("LOWER(anime_title) LIKE :query OR LOWER(name) LIKE :query", query: "%#{escaped_query}%")
  }

  def scene_time
    format("%02d:%02d", scene_minutes, scene_seconds)
  end

  private

  def image_url_must_be_http
    return if image_url.blank?

    uri = URI.parse(image_url)
    return if uri.is_a?(URI::HTTP) && uri.host.present?

    errors.add(:image_url, "must be an HTTP or HTTPS URL")
  rescue URI::InvalidURIError
    errors.add(:image_url, "must be a valid URL")
  end
end
