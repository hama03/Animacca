class ApplicationController < ActionController::API
  rescue_from ActiveRecord::RecordNotFound do
    render json: { error: "指定された聖地が見つかりません。" }, status: :not_found
  end
end
