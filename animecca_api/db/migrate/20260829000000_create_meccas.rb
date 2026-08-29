class CreateMeccas < ActiveRecord::Migration[7.1]
  def change
    create_table :meccas do |t|
      t.string :anime_title, null: false
      t.integer :episode, null: false
      t.integer :scene_minutes, null: false, default: 0
      t.integer :scene_seconds, null: false, default: 0
      t.string :name, null: false
      t.text :description, null: false
      t.string :address, null: false
      t.string :prefecture, null: false
      t.decimal :latitude, precision: 10, scale: 7, null: false
      t.decimal :longitude, precision: 10, scale: 7, null: false
      t.string :image_url

      t.timestamps
    end

    add_index :meccas, :anime_title
    add_index :meccas, :prefecture
  end
end
