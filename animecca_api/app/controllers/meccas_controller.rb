class MeccasController < ApplicationController
  before_action :set_mecca, only: %i[show update destroy]

  def index
    meccas = Mecca.newest_first
    meccas = meccas.matching(params[:q]) if params[:q].present?
    meccas = meccas.in_prefecture(params[:prefecture]) if params[:prefecture].present?

    render json: { meccas: meccas.map { |mecca| serialize(mecca) } }
  end

  def show
    render json: { mecca: serialize(@mecca) }
  end

  def create
    mecca = Mecca.new(mecca_params)

    if mecca.save
      render json: { mecca: serialize(mecca) }, status: :created
    else
      render json: { errors: mecca.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    if @mecca.update(mecca_params)
      render json: { mecca: serialize(@mecca) }
    else
      render json: { errors: @mecca.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    @mecca.destroy!
    head :no_content
  end

  private

  def set_mecca
    @mecca = Mecca.find(params[:id])
  end

  def mecca_params
    params.require(:mecca).permit(
      :anime_title,
      :episode,
      :scene_minutes,
      :scene_seconds,
      :name,
      :description,
      :address,
      :prefecture,
      :latitude,
      :longitude,
      :image_url
    )
  end

  def serialize(mecca)
    mecca.as_json(methods: :scene_time)
  end
end
